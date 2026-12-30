import java.net.URI;
import java.net.http.*;
class App {
  private static final HttpClient CLIENT=HttpClient.newHttpClient();
  static HttpResponse<String> request(int port, String path, String key) throws Exception {
    var req=HttpRequest.newBuilder(URI.create("http://127.0.0.1:"+port+"/orders/"+path));
    if (key!=null) req.header("Event-Id",key).POST(HttpRequest.BodyPublishers.noBody());
    return CLIENT.send(req.build(),HttpResponse.BodyHandlers.ofString());
  }
  public static void main(String[] args) throws Exception {
    if (args.length>0 && args[0].equals("serve")) {
      int port;
      try {
        port = Integer.parseInt(System.getenv().getOrDefault("PORT","8789"));
        if (port < 1 || port > 65535) throw new NumberFormatException();
      } catch (NumberFormatException e) {
        System.err.println("Choose a PORT between 1 and 65535.");
        System.exit(1);
        return;
      }
      try {
        var service=Api.start(port);
        Runtime.getRuntime().addShutdownHook(new Thread(() -> service.stop(1)));
      } catch (java.net.BindException e) {
        System.err.println("Port "+port+" is unavailable. Choose another PORT.");
        System.exit(1);
      }
      System.out.println("Orders API on http://127.0.0.1:"+port+"/orders/");
      return;
    }
    var api=Api.start(0);
    try {
      for(String action:new String[]{"pay","cancel","refund"})
        System.out.println(request(api.getAddress().getPort(),"o1/"+action,action).body());
    } finally { api.stop(0); }
  }
}
