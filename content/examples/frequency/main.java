import java.util.*;
class Main {
  public static void main(String[] args) {
    Map<Integer, Integer> counts = new HashMap<>();
    for (int x : new int[] {4, 2, 4, 3, 2, 4}) counts.put(x, counts.getOrDefault(x, 0) + 1);
    System.out.println(counts.get(4));
  }
}
