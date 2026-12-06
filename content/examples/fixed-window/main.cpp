#include <algorithm>
#include <iostream>
#include <optional>
#include <stdexcept>
#include <unordered_map>
#include <vector>
using namespace std;
int main() {
  vector<int> a = {2, 1, 5, 1, 3, 2};
  int k = 3;
  if (k < 1 || k > (int)a.size()) throw invalid_argument("window");
  long long current = 0;
  for (int i = 0; i < k; i++) current += a[i];
  long long best = current;
  for (int r = k; r < (int)a.size(); r++) {
    current += a[r] - a[r - k];
    best = max(best, current);
  }
  cout << best << "\n";
}
