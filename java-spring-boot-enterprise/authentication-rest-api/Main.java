import com.sun.net.httpserver.HttpServer;
import java.net.*;
import java.net.http.*;
import java.util.Map;

class Main {
  public static void main(String[] args) throws Exception {
    var sessions = Map.of("Bearer demo-a", "member", "Bearer demo-b", "admin");
    var server = HttpServer.create(new InetSocketAddress("127.0.0.1", 0), 0);
    server.createContext("/", request -> {
      try (request) {
        var auth = request.getRequestHeaders().getFirst("Authorization");
        var role = auth == null ? null : sessions.get(auth);
        int code = role == null ? 401 : switch (request.getRequestURI().getPath()) {
          case "/me" -> 200;
          case "/audit" -> role.equals("admin") ? 200 : 403;
          default -> 404;
        };
        request.sendResponseHeaders(code, -1);
      }
    });
    server.start();
    try {
      var uri = URI.create("http://127.0.0.1:" + server.getAddress().getPort() + "/audit");
      var client = HttpClient.newHttpClient();
      for (var test : Map.of("missing",401,"demo-a",403,"demo-b",200).entrySet()) {
        var req = HttpRequest.newBuilder(uri).header("Authorization","Bearer "+test.getKey()).build();
        int status = client.send(req, HttpResponse.BodyHandlers.discarding()).statusCode();
        if (status != test.getValue()) throw new AssertionError(status);
        System.out.println(status);
      }
    } finally { server.stop(0); }
  }
}
