import java.util.*;
class Main {
  public static void main(String[] args) {
    int[] a = {8, 3, 5, 3};
    int answer = -1;
    for (int i = 0; i < a.length; i++)
      if (a[i] == 3) {
        answer = i;
        break;
      }
    System.out.println(answer);
  }
}
