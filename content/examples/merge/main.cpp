#include <algorithm>
#include <iostream>
#include <optional>
#include <stdexcept>
#include <unordered_map>
#include <vector>
using namespace std;
int main() {
  vector<int> l = {1, 4, 6}, r = {2, 3, 7}, a;
  int i = 0, j = 0;
  while (i < (int)l.size() && j < (int)r.size())
    a.push_back(l[i] <= r[j] ? l[i++] : r[j++]);
  while (i < (int)l.size()) a.push_back(l[i++]);
  while (j < (int)r.size()) a.push_back(r[j++]);
  for (int i = 0; i < (int)a.size(); i++) cout << (i == 0 ? "" : " ") << a[i];
  cout << "\n";
}
