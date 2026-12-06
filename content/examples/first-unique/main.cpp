#include <algorithm>
#include <iostream>
#include <optional>
#include <stdexcept>
#include <unordered_map>
#include <vector>
using namespace std;
int main() {
  vector<int> a = {4, 4, 7, 2, 2};
  unordered_map<int, int> c;
  for (int x : a) c[x]++;
  optional<int> answer;
  for (int x : a)
    if (c[x] == 1) {
      answer = x;
      break;
    }
  if (answer)
    cout << *answer << "\n";
  else
    cout << "none\n";
}
