#include <algorithm>
#include <iostream>
#include <optional>
#include <stdexcept>
#include <unordered_map>
#include <vector>
using namespace std;
int main() {
  vector<int> a = {-8, -2};
  if (a.empty()) throw invalid_argument("nonempty");
  int best = a[0];
  for (int x : a)
    if (x > best) best = x;
  cout << best << "\n";
}
