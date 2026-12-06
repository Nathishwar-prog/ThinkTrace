import java.util.*;
class Main {
  public static void main(String[] args) {
    int[] a = {2, 7, 11, 15};
    int target = 9;
    Map<Integer, Integer> seen = new HashMap<>();
    String answer = "none";
    for (int i = 0; i < a.length; i++) {
      if (seen.containsKey(target - a[i])) {
        answer = seen.get(target - a[i]) + " " + i;
        break;
      }
      seen.put(a[i], i);
    }
    System.out.println(answer);
  }
}
