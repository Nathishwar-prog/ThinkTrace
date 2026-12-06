import java.util.*;
class Main {
  public static void main(String[] args) {
    int[] input = {1, 1, 2, 2, 3};
    int w = 0;
    for (int x : input)
      if (w == 0 || input[w - 1] != x)
        input[w++] = x;
    int[] a = Arrays.copyOf(input, w);
    for (int i = 0; i < a.length; i++) System.out.print((i == 0 ? "" : " ") + a[i]);
    System.out.println();
  }
}
