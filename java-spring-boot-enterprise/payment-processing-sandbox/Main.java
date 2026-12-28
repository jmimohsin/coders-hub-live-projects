import java.util.concurrent.*;
class Main {
  private final ConcurrentMap<String,Long> receipts = new ConcurrentHashMap<>();
  String charge(String key,long cents) {
    if(cents<=0) return "Invalid";
    Long old = receipts.putIfAbsent(key,cents);
    if(old == null) return "Accepted";
    return old == cents ? "Replay" : "Conflict";
  }
  public static void main(String[] args) throws Exception {
    var ledger = new Main();
    var pool = Executors.newFixedThreadPool(4);
    for(int n=0;n<20;n++) pool.submit(() -> ledger.charge("a",500));
    pool.shutdown();
    if(!pool.awaitTermination(5,TimeUnit.SECONDS)) throw new AssertionError();
    if(!ledger.charge("a",501).equals("Conflict")) throw new AssertionError();
    ledger.charge("b",300);
    long total = ledger.receipts.values().stream().mapToLong(Long::longValue).sum();
    if(total!=800) throw new AssertionError(total);
    System.out.println(total+" cents");
  }
}
