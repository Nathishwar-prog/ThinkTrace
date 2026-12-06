#include <algorithm>
#include <iostream>
#include <optional>
#include <stdexcept>
#include <unordered_map>
#include <vector>
using namespace std;
int main() {
  vector<int> a = {1, 2, 2, 4};
  int low = 0, high = a.size(), target = 2;
  while (low < high) {
    int mid = low + (high - low) / 2;
    if (a[mid] < target)
      low = mid + 1;
    else
      high = mid;
  }
  cout << low << "\n";
}
