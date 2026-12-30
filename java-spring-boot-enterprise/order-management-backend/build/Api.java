import com.sun.net.httpserver.*;
import java.io.IOException;
import java.net.*;
import java.nio.charset.StandardCharsets;
final class Api {
  static HttpServer start(int port) throws IOException {
    Orders store = new Orders();
    HttpServer server = HttpServer.create(new InetSocketAddress("127.0.0.1",port),0);
    server.createContext("/orders/", request -> {
      String[] route = request.getRequestURI().getRawPath().split("/", -1);
      int status = 400;
      String body = "Use GET /orders/id or POST /orders/id/action with Event-Id";
      try {
        if (route.length < 3 || !route[2].matches("[A-Za-z0-9_-]{1,40}")) throw new IllegalArgumentException("Bad order ID");
        if (route.length == 3 && request.getRequestMethod().equals("GET")) {
          var state = store.get(route[2]);
          status = state.isPresent() ? 200 : 404;
          body = state.map(Enum::name).orElse("Unknown order");
        } else if (route.length == 4 && request.getRequestMethod().equals("POST")) {
          String key = request.getRequestHeaders().getFirst("Event-Id");
          if (key != null && !key.isBlank() && java.util.Set.of("pay","cancel","ship","refund").contains(route[3])) {
            body = store.apply(route[2],new Orders.Event(key,route[3])).name();
            status = 200;
          }
        }
      } catch (IllegalStateException e) { status=409; body=java.util.Objects.requireNonNullElse(e.getMessage(), "Request rejected"); }
        catch (IllegalArgumentException e) { status=400; body=java.util.Objects.requireNonNullElse(e.getMessage(), "Request rejected"); }
      byte[] bytes = body.getBytes(StandardCharsets.UTF_8);
      request.getResponseHeaders().set("Content-Type","text/plain; charset=utf-8");
      request.getResponseHeaders().set("Cache-Control","no-store");
      request.sendResponseHeaders(status,bytes.length);
      try (var out=request.getResponseBody()) { out.write(bytes); }
    });
    server.start();
    return server;
  }
}
