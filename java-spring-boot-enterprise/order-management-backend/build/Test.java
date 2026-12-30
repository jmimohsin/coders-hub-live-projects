class Test {
  static void check(boolean ok) { if (!ok) throw new AssertionError(); }
  public static void main(String[] args) throws Exception {
    var api=Api.start(0);
    int port=api.getAddress().getPort();
    try {
      check(App.request(port,"a",null).statusCode()==404);
      check(App.request(port,"a/ship","early").statusCode()==409);
      check(App.request(port,"a/pay","one").body().equals("PAID"));
      check(App.request(port,"b/pay","one").statusCode()==409);
      check(App.request(port,"a/ship","two").body().equals("SHIPPED"));
      check(App.request(port,"a/pay","one").body().equals("PAID"));
      check(App.request(port,"a",null).body().equals("SHIPPED"));
      check(App.request(port,"a/cancel","three").statusCode()==409);
      check(App.request(port,"b/pay","b1").statusCode()==200);
      check(App.request(port,"b/cancel","b2").body().equals("REFUND_DUE"));
      check(App.request(port,"b/refund","b3").body().equals("REFUNDED"));
      check(App.request(port,"/pay","empty").statusCode()==400);
      check(App.request(port,"z/pay","  ").statusCode()==400);
      check(App.request(port,"a/",null).statusCode()==400);
      check(App.request(port,"a",null).headers().firstValue("Content-Type").orElse("").equals("text/plain; charset=utf-8"));
      check(App.request(port,"a/unknown","other").statusCode()==400);
      check(App.request(port,"a",null).headers().firstValue("Cache-Control").orElse("").equals("no-store"));
      System.out.println("17 HTTP checks passed");
    } finally { api.stop(0); }
  }
}
