import java.net.URI;
import java.net.http.*;
class App {
  static HttpResponse<String> request(int port, String path, String key) throws Exception {
    var req=HttpRequest.newBuilder(URI.create("http://127.0.0.1:"+port+"/orders/"+path));
    if (key!=null) req.header("Event-Id",key).POST(HttpRequest.BodyPublishers.noBody());
    return HttpClient.newHttpClient().send(req.build(),HttpResponse.BodyHandlers.ofString());
  }
  public static void main(String[] args) throws Exception {
    if (args.length>0 && args[0].equals("serve")) {
      Api.start(8789);
      System.out.println("Orders API on http://127.0.0.1:8789/orders/");
      return;
    }
    var api=Api.start(0);
    try {
      for(String action:new String[]{"pay","cancel","refund"})
        System.out.println(request(api.getAddress().getPort(),"o1/"+action,action).body());
    } finally { api.stop(0); }
  }
}
