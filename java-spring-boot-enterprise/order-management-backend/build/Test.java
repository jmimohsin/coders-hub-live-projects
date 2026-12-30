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
      System.out.println("11 HTTP checks passed");
    } finally { api.stop(0); }
  }
}
