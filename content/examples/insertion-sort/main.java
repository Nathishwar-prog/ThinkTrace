import java.util.*;
class Main {
  public static void main(String[] args) {
    int[] a = {2, 5, 3, 1};
    for (int i = 1; i < a.length; i++) {
      int key = a[i], j = i - 1;
      while (j >= 0 && a[j] > key) {
        a[j + 1] = a[j];
        j--;
      }
      a[j + 1] = key;
    }
    for (int i = 0; i < a.length; i++) System.out.print((i == 0 ? "" : " ") + a[i]);
    System.out.println();
  }
}
