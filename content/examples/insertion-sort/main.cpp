#include <algorithm>
#include <iostream>
#include <optional>
#include <stdexcept>
#include <unordered_map>
#include <vector>
using namespace std;
int main() {
  vector<int> a = {2, 5, 3, 1};
  for (int i = 1; i < (int)a.size(); i++) {
    int key = a[i], j = i - 1;
    while (j >= 0 && a[j] > key) {
      a[j + 1] = a[j];
      j--;
    }
    a[j + 1] = key;
  }
  for (int i = 0; i < (int)a.size(); i++) cout << (i == 0 ? "" : " ") << a[i];
  cout << "\n";
}
