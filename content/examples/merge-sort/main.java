import java.util.*;
class Main {
  static int[] sort(int[] a) {
    if (a.length <= 1)
      return a.clone();
    int mid = a.length / 2;
    int[] l = sort(Arrays.copyOfRange(a, 0, mid)), r = sort(Arrays.copyOfRange(a, mid, a.length)),
          out = new int[a.length];
    int i = 0, j = 0, k = 0;
    while (i < l.length && j < r.length) out[k++] = l[i] <= r[j] ? l[i++] : r[j++];
    while (i < l.length) out[k++] = l[i++];
    while (j < r.length) out[k++] = r[j++];
    return out;
  }
  public static void main(String[] args) {
    int[] a = sort(new int[] {4, 1, 3, 2});
    for (int i = 0; i < a.length; i++) System.out.print((i == 0 ? "" : " ") + a[i]);
    System.out.println();
  }
}
