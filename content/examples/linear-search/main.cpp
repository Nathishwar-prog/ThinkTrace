#include <algorithm>
#include <iostream>
#include <optional>
#include <stdexcept>
#include <unordered_map>
#include <vector>
using namespace std;
int main() {
  vector<int> a = {8, 3, 5, 3};
  int answer = -1;
  for (int i = 0; i < (int)a.size(); i++)
    if (a[i] == 3) {
      answer = i;
      break;
    }
  cout << answer << "\n";
}
