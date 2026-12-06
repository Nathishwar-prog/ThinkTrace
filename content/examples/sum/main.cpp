#include <algorithm>
#include <iostream>
#include <optional>
#include <stdexcept>
#include <unordered_map>
#include <vector>
using namespace std;
int main() {
  vector<int> a = {5, -2, 8};
  long long total = 0;
  for (int x : a) total += x;
  cout << total << "\n";
}
