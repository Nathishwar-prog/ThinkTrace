import java.util.*;
class Main {
  public static void main(String[] args) {
    int[] a = {7, 7, 2, 5};
    Integer first = null, second = null;
    for (int x : a) {
      if (first == null || x > first) {
        second = first;
        first = x;
      } else if (x != first && (second == null || x > second))
        second = x;
    }
    System.out.println(second == null ? "none" : second);
  }
}
