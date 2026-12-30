import com.sun.net.httpserver.*;
import java.io.IOException;
import java.net.*;
import java.nio.charset.StandardCharsets;
final class Api {
  static HttpServer start(int port) throws IOException {
    Orders store = new Orders();
    HttpServer server = HttpServer.create(new InetSocketAddress("127.0.0.1",port),0);
    server.createContext("/orders/", request -> {
      String[] route = request.getRequestURI().getPath().split("/");
      int status = 400;
      String body = "Use GET /orders/id or POST /orders/id/action with Event-Id";
      try {
        if (route.length == 3 && request.getRequestMethod().equals("GET")) {
          var state = store.get(route[2]);
          status = state.isPresent() ? 200 : 404;
          body = state.map(Enum::name).orElse("Unknown order");
        } else if (route.length == 4 && request.getRequestMethod().equals("POST")) {
          String key = request.getRequestHeaders().getFirst("Event-Id");
          if (key != null) {
            body = store.apply(route[2],new Orders.Event(key,route[3])).name();
            status = 200;
          }
        }
      } catch (IllegalStateException e) { status=409; body=e.getMessage(); }
        catch (IllegalArgumentException e) { status=400; body=e.getMessage(); }
      byte[] bytes = body.getBytes(StandardCharsets.UTF_8);
      request.sendResponseHeaders(status,bytes.length);
      try (var out=request.getResponseBody()) { out.write(bytes); }
    });
    server.start();
    return server;
  }
}
