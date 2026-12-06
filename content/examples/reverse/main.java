import java.util.*;
class Main {
  public static void main(String[] args) {
    int[] a = {1, 2, 3, 4, 5};
    for (int l = 0, r = a.length - 1; l < r; l++, r--) {
      int t = a[l];
      a[l] = a[r];
      a[r] = t;
    }
    for (int i = 0; i < a.length; i++) System.out.print((i == 0 ? "" : " ") + a[i]);
    System.out.println();
  }
}
