#include <iostream>
#include <vector>
using namespace std;
vector<int> mergeSort(const vector<int>& a) {
  if (a.size() <= 1) return a;
  auto mid = a.begin() + a.size() / 2;
  auto l = mergeSort(vector<int>(a.begin(), mid)),
       r = mergeSort(vector<int>(mid, a.end()));
  vector<int> out;
  size_t i = 0, j = 0;
  while (i < l.size() && j < r.size())
    out.push_back(l[i] <= r[j] ? l[i++] : r[j++]);
  while (i < l.size()) out.push_back(l[i++]);
  while (j < r.size()) out.push_back(r[j++]);
  return out;
}
int main() {
  auto a = mergeSort({4, 1, 3, 2});
  for (size_t i = 0; i < a.size(); i++) cout << (i ? " " : "") << a[i];
  cout << "\n";
}
