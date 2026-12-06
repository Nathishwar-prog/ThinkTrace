import java.util.*;
class Main {
  public static void main(String[] args) {
    int[] a = {-8, -2};
    if (a.length == 0)
      throw new IllegalArgumentException();
    int best = a[0];
    for (int x : a)
      if (x > best)
        best = x;
    System.out.println(best);
  }
}
