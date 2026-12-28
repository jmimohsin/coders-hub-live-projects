import java.util.*;
class Main {
  enum State { NEW, PAID, SHIPPED, CANCELLED, REFUND_DUE }
  record Move(State from, String action) {}
  static final Map<Move,State> rules = Map.of(
    new Move(State.NEW,"pay"), State.PAID,
    new Move(State.NEW,"cancel"), State.CANCELLED,
    new Move(State.PAID,"ship"), State.SHIPPED,
    new Move(State.PAID,"cancel"), State.REFUND_DUE);
  static void check(State expected, String... actions) {
    State current = State.NEW;
    for (String action : actions) {
      var move = new Move(current,action);
      current = rules.getOrDefault(move,current);
      System.out.println(move + " -> " + current);
    }
    if (current != expected) throw new AssertionError(current);
  }
  public static void main(String[] args) {
    check(State.NEW,"ship");
    check(State.SHIPPED,"pay","ship","cancel");
    check(State.REFUND_DUE,"pay","cancel");
  }
}
