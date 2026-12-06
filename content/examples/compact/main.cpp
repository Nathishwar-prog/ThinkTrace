#include <algorithm>
#include <iostream>
#include <optional>
#include <stdexcept>
#include <unordered_map>
#include <vector>
using namespace std;
int main() {
  vector<int> a = {1, 1, 2, 2, 3};
  int w = 0;
  for (int x : a)
    if (w == 0 || a[w - 1] != x) a[w++] = x;
  a.resize(w);
  for (int i = 0; i < (int)a.size(); i++) cout << (i == 0 ? "" : " ") << a[i];
  cout << "\n";
}
