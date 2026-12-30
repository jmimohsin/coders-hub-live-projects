import java.util.*;
final class Orders {
  enum State { NEW, PAID, SHIPPED, CANCELLED, REFUND_DUE, REFUNDED }
  record Event(String id, String action) {}
  record Change(String order, String action, State result) {}
  private final Map<String,State> orders = new HashMap<>();
  private final Map<String,Change> events = new LinkedHashMap<>();

  // Keep validation and both maps under one lock even with a threaded HTTP executor.
  synchronized State apply(String order, Event event) {
    if (!order.matches("[A-Za-z0-9_-]{1,40}") || !event.id().matches("[A-Za-z0-9_-]{1,40}"))
      throw new IllegalArgumentException("Bad ID");
    Change prior = events.get(event.id());
    if (prior != null) {
      if (!prior.order().equals(order) || !prior.action().equals(event.action()))
        throw new IllegalStateException("Event ID conflict");
      return prior.result();
    }
    State current = orders.getOrDefault(order,State.NEW);
    State next = switch (current + "/" + event.action()) {
      case "NEW/pay" -> State.PAID;
      case "NEW/cancel" -> State.CANCELLED;
      case "PAID/cancel" -> State.REFUND_DUE;
      case "PAID/ship" -> State.SHIPPED;
      case "REFUND_DUE/refund" -> State.REFUNDED;
      default -> throw new IllegalStateException("Invalid transition");
    };
    orders.put(order,next);
    events.put(event.id(),new Change(order,event.action(),next));
    return next;
  }
  synchronized Optional<State> get(String id) { return Optional.ofNullable(orders.get(id)); }
}
