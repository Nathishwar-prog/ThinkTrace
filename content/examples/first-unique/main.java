import java.util.*;
class Main {
  public static void main(String[] args) {
    int[] a = {4, 4, 7, 2, 2};
    Map<Integer, Integer> counts = new HashMap<>();
    for (int x : a) counts.put(x, counts.getOrDefault(x, 0) + 1);
    Integer answer = null;
    for (int x : a)
      if (counts.get(x) == 1) {
        answer = x;
        break;
      }
    System.out.println(answer == null ? "none" : answer);
  }
}
