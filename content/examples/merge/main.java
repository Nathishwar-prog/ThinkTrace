import java.util.*;
class Main {
  public static void main(String[] args) {
    int[] l = {1, 4, 6}, r = {2, 3, 7}, a = new int[l.length + r.length];
    int i = 0, j = 0, k = 0;
    while (i < l.length && j < r.length) a[k++] = l[i] <= r[j] ? l[i++] : r[j++];
    while (i < l.length) a[k++] = l[i++];
    while (j < r.length) a[k++] = r[j++];
    for (int outIndex = 0; outIndex < a.length; outIndex++)
      System.out.print((outIndex == 0 ? "" : " ") + a[outIndex]);
    System.out.println();
  }
}
