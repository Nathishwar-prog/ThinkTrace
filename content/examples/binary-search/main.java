import java.util.*;
class Main {
  public static void main(String[] args) {
    int[] a = {2, 5, 8, 12, 16, 23, 38};
    int low = 0, high = a.length - 1, target = 16, answer = -1;
    while (low <= high) {
      int mid = low + (high - low) / 2;
      if (a[mid] == target) {
        answer = mid;
        break;
      }
      if (a[mid] < target)
        low = mid + 1;
      else
        high = mid - 1;
    }
    System.out.println(answer);
  }
}
