#include <algorithm>
#include <iostream>
#include <optional>
#include <stdexcept>
#include <unordered_map>
#include <vector>
using namespace std;
int main() {
  vector<int> a = {1, 2, 3, 4, 5};
  for (int l = 0, r = a.size() - 1; l < r; l++, r--) swap(a[l], a[r]);
  for (int i = 0; i < (int)a.size(); i++) cout << (i == 0 ? "" : " ") << a[i];
  cout << "\n";
}
