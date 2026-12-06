import java.util.*;
class Main {
  public static void main(String[] args) {
    int[] a = {1, 2, 4, 7, 11};
    int target = 9, l = 0, r = a.length - 1;
    while (l < r) {
      long s = (long) a[l] + a[r];
      if (s == target)
        break;
      if (s < target)
        l++;
      else
        r--;
    }
    System.out.println(l < r ? l + " " + r : "none");
  }
}
