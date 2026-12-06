import java.util.*;
class Main {
  public static void main(String[] args) {
    int[] a = {1, 2, 2, 4};
    int low = 0, high = a.length, target = 2;
    while (low < high) {
      int mid = low + (high - low) / 2;
      if (a[mid] < target)
        low = mid + 1;
      else
        high = mid;
    }
    System.out.println(low);
  }
}
