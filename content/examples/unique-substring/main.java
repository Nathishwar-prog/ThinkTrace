import java.util.*;
class Main {
  public static void main(String[] args) {
    String s = "abcabcbb";
    Map<Character, Integer> last = new HashMap<>();
    int left = 0, best = 0;
    for (int r = 0; r < s.length(); r++) {
      char c = s.charAt(r);
      left = Math.max(left, last.getOrDefault(c, -1) + 1);
      best = Math.max(best, r - left + 1);
      last.put(c, r);
    }
    System.out.println(best);
  }
}
