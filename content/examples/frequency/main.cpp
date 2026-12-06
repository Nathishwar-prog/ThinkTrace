#include <algorithm>
#include <iostream>
#include <optional>
#include <stdexcept>
#include <unordered_map>
#include <vector>
using namespace std;
int main() {
  unordered_map<int, int> counts;
  for (int x : vector<int>{4, 2, 4, 3, 2, 4}) counts[x]++;
  cout << counts[4] << "\n";
}
