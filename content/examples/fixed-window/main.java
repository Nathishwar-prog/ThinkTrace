import java.util.*;
class Main {
  public static void main(String[] args) {
    int[] a = {2, 1, 5, 1, 3, 2};
    int k = 3;
    if (k < 1 || k > a.length)
      throw new IllegalArgumentException();
    long current = 0;
    for (int i = 0; i < k; i++) current += a[i];
    long best = current;
    for (int r = k; r < a.length; r++) {
      current += a[r] - a[r - k];
      best = Math.max(best, current);
    }
    System.out.println(best);
  }
}
