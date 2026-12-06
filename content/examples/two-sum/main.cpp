#include <algorithm>
#include <iostream>
#include <optional>
#include <stdexcept>
#include <unordered_map>
#include <vector>
using namespace std;
int main() {
  vector<int> a = {2, 7, 11, 15};
  int target = 9;
  unordered_map<int, int> seen;
  bool found = false;
  for (int i = 0; i < (int)a.size(); i++) {
    auto it = seen.find(target - a[i]);
    if (it != seen.end()) {
      cout << it->second << " " << i << "\n";
      found = true;
      break;
    }
    seen[a[i]] = i;
  }
  if (!found) cout << "none\n";
}
