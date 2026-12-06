#include <bits/stdc++.h>
using namespace std;
int main() {
  string s = "abcabcbb";
  unordered_map<char, int> last;
  int left = 0, best = 0;
  for (int r = 0; r < (int)s.size(); r++) {
    char c = s[r];
    auto it = last.find(c);
    if (it != last.end()) left = max(left, it->second + 1);
    best = max(best, r - left + 1);
    last[c] = r;
  }
  cout << best << "\n";
}
