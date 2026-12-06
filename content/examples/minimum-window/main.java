import java.util.*;
class Main {
  public static void main(String[] args) {
    int[] a = {2, 3, 1, 2, 4, 3};
    int target = 7, left = 0, best = a.length + 1;
    long total = 0;
    for (int x : a)
      if (x <= 0)
        throw new IllegalArgumentException();
    for (int r = 0; r < a.length; r++) {
      total += a[r];
      while (total >= target) {
        best = Math.min(best, r - left + 1);
        total -= a[left++];
      }
    }
    System.out.println(best > a.length ? 0 : best);
  }
}
