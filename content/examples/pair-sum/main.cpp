#include <algorithm>
#include <iostream>
#include <optional>
#include <stdexcept>
#include <unordered_map>
#include <vector>
using namespace std;
int main() {
  vector<int> a = {1, 2, 4, 7, 11};
  int target = 9, l = 0, r = a.size() - 1;
  while (l < r) {
    long long s = (long long)a[l] + a[r];
    if (s == target) break;
    if (s < target)
      l++;
    else
      r--;
  }
  if (l < r)
    cout << l << " " << r << "\n";
  else
    cout << "none\n";
}
