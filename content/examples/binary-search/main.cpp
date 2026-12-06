#include <algorithm>
#include <iostream>
#include <optional>
#include <stdexcept>
#include <unordered_map>
#include <vector>
using namespace std;
int main() {
  vector<int> a = {2, 5, 8, 12, 16, 23, 38};
  int low = 0, high = (int)a.size() - 1, target = 16, answer = -1;
  while (low <= high) {
    int mid = low + (high - low) / 2;
    if (a[mid] == target) {
      answer = mid;
      break;
    }
    if (a[mid] < target)
      low = mid + 1;
    else
      high = mid - 1;
  }
  cout << answer << "\n";
}
