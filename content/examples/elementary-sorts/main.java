import java.util.*;
class Main {
  public static void main(String[] args) {
    int[] a = {3, 1, 2};
    for (int end = a.length - 1; end > 0; end--) {
      boolean swapped = false;
      for (int j = 0; j < end; j++)
        if (a[j] > a[j + 1]) {
          int t = a[j];
          a[j] = a[j + 1];
          a[j + 1] = t;
          swapped = true;
        }
      if (!swapped)
        break;
    }
    for (int i = 0; i < a.length; i++) System.out.print((i == 0 ? "" : " ") + a[i]);
    System.out.println();
  }
}
