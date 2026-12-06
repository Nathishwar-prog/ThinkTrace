#include <algorithm>
#include <iostream>
#include <optional>
#include <stdexcept>
#include <unordered_map>
#include <vector>
using namespace std;
int main() {
  vector<int> a = {3, 1, 2};
  for (int end = (int)a.size() - 1; end > 0; end--) {
    bool swapped = false;
    for (int j = 0; j < end; j++)
      if (a[j] > a[j + 1]) {
        swap(a[j], a[j + 1]);
        swapped = true;
      }
    if (!swapped) break;
  }
  for (int i = 0; i < (int)a.size(); i++) cout << (i == 0 ? "" : " ") << a[i];
  cout << "\n";
}
