#include <bits/stdc++.h>
using namespace std;
int main() {
  vector<int> a = {7, 7, 2, 5};
  optional<int> first, second;
  for (int x : a) {
    if (!first || x > *first) {
      second = first;
      first = x;
    } else if (x != *first && (!second || x > *second))
      second = x;
  }
  if (second)
    cout << *second << "\n";
  else
    cout << "none\n";
}
