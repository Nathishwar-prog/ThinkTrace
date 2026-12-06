#include <algorithm>
#include <iostream>
#include <optional>
#include <stdexcept>
#include <unordered_map>
#include <vector>
using namespace std;
int main() {
  vector<int> a = {2, 3, 1, 2, 4, 3};
  int target = 7, left = 0, best = a.size() + 1;
  long long total = 0;
  for (int x : a)
    if (x <= 0) throw invalid_argument("positive");
  for (int r = 0; r < (int)a.size(); r++) {
    total += a[r];
    while (total >= target) {
      best = min(best, r - left + 1);
      total -= a[left++];
    }
  }
  cout << (best > (int)a.size() ? 0 : best) << "\n";
}
