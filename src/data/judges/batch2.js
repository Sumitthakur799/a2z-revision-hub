// Judge specs for Step 6 (Learn LinkedList: 31) and Step 7 (Recursion: 26) — Total: 57 problems
export const JUDGE_BATCH_2 = {
  // ── Step 6: Learn LinkedList (31) ─────────────────────────────────────────
  280: {
    hint: "Input: n, then n integers. Return head of singly linked list built in order.",
    starter: `class Solution {
public:
    ListNode* constructLL(vector<int>& arr) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<int> arr = __readVec(n);
    Solution sol;
    ListNode* head = sol.constructLL(arr);
    __printList(head);
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "4\n4 2 5 1", expected: "4 2 5 1" },
      { label: "Sample 2", input: "1\n9", expected: "9" },
      { label: "Hidden 1", input: "0", expected: "", hidden: true },
      { label: "Hidden 2", input: "5\n-3 0 7 7 2", expected: "-3 0 7 7 2", hidden: true },
    ],
  },

  281: {
    hint: "Input: n, n list values, x, pos (0=head, n=tail). Return head after inserting x at 0-based index pos.",
    starter: `class Solution {
public:
    ListNode* insertAtPosition(ListNode* head, int x, int pos) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    ListNode* head = __buildList(n);
    int x, pos;
    cin >> x >> pos;
    Solution sol;
    head = sol.insertAtPosition(head, x, pos);
    __printList(head);
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "3\n1 2 3\n0 0", expected: "0 1 2 3" },
      { label: "Sample 2", input: "3\n1 2 3\n4 3", expected: "1 2 3 4" },
      { label: "Hidden 1", input: "0\n42 0", expected: "42", hidden: true },
      { label: "Hidden 2", input: "4\n10 20 40 50\n30 2", expected: "10 20 30 40 50", hidden: true },
    ],
  },

  282: {
    hint: "Input: n, n list values, key. Return head after deleting the first occurrence of key (if present).",
    starter: `class Solution {
public:
    ListNode* deleteNode(ListNode* head, int key) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    ListNode* head = __buildList(n);
    int key;
    cin >> key;
    Solution sol;
    head = sol.deleteNode(head, key);
    __printList(head);
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "4\n4 5 1 9\n5", expected: "4 1 9" },
      { label: "Sample 2", input: "2\n1 2\n2", expected: "1" },
      { label: "Hidden 1", input: "3\n7 8 9\n7", expected: "8 9", hidden: true },
      { label: "Hidden 2", input: "3\n1 2 3\n99", expected: "1 2 3", hidden: true },
    ],
  },

  283: {
    hint: "Input: n, n list values. Return the total number of nodes in the linked list.",
    starter: `class Solution {
public:
    int getCount(ListNode* head) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    ListNode* head = __buildList(n);
    Solution sol;
    cout << sol.getCount(head) << '\\n';
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "5\n1 2 3 4 5", expected: "5" },
      { label: "Sample 2", input: "0", expected: "0" },
      { label: "Hidden 1", input: "1\n42", expected: "1", hidden: true },
      { label: "Hidden 2", input: "7\n10 20 30 40 50 60 70", expected: "7", hidden: true },
    ],
  },

  284: {
    hint: "Input: n, n list values, key. Return true if key exists in the linked list, else false.",
    starter: `class Solution {
public:
    bool searchKey(ListNode* head, int key) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    ListNode* head = __buildList(n);
    int key;
    cin >> key;
    Solution sol;
    cout << (sol.searchKey(head, key) ? "true" : "false") << '\\n';
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "4\n1 2 3 4\n3", expected: "true" },
      { label: "Sample 2", input: "4\n1 2 3 4\n9", expected: "false" },
      { label: "Hidden 1", input: "0\n5", expected: "false", hidden: true },
      { label: "Hidden 2", input: "5\n-10 0 5 12 99\n-10", expected: "true", hidden: true },
    ],
  },

  285: {
    hint: "Input: n, n integers. Return head of doubly linked list with valid prev and next links.",
    starter: `class Solution {
public:
    DLLNode* constructDLL(vector<int>& arr) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<int> arr = __readVec(n);
    Solution sol;
    DLLNode* head = sol.constructDLL(arr);
    if (head && head->prev != nullptr) { cout << "INVALID_PREV\\n"; return 0; }
    DLLNode* cur = head;
    int guard = 0;
    while (cur && cur->next && guard++ < 100000) {
        if (cur->next->prev != cur) { cout << "INVALID_PREV\\n"; return 0; }
        cur = cur->next;
    }
    __printDLL(head);
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "3\n1 2 3", expected: "1 2 3" },
      { label: "Sample 2", input: "1\n7", expected: "7" },
      { label: "Hidden 1", input: "0", expected: "", hidden: true },
      { label: "Hidden 2", input: "5\n10 -2 0 4 4", expected: "10 -2 0 4 4", hidden: true },
    ],
  },

  286: {
    hint: "Input: n, n DLL values, x, pos (0=head, n=tail). Return head after inserting x at 0-based index pos.",
    starter: `class Solution {
public:
    DLLNode* insertAtPosition(DLLNode* head, int x, int pos) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    DLLNode* head = __buildDLL(n);
    int x, pos;
    cin >> x >> pos;
    Solution sol;
    head = sol.insertAtPosition(head, x, pos);
    if (head && head->prev != nullptr) { cout << "INVALID_PREV\\n"; return 0; }
    DLLNode* cur = head;
    int guard = 0;
    while (cur && cur->next && guard++ < 100000) {
        if (cur->next->prev != cur) { cout << "INVALID_PREV\\n"; return 0; }
        cur = cur->next;
    }
    __printDLL(head);
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "3\n2 4 5\n6 3", expected: "2 4 5 6" },
      { label: "Sample 2", input: "2\n1 3\n0 0", expected: "0 1 3" },
      { label: "Hidden 1", input: "3\n1 4 5\n2 1", expected: "1 2 4 5", hidden: true },
      { label: "Hidden 2", input: "0\n9 0", expected: "9", hidden: true },
    ],
  },

  287: {
    hint: "Input: n, n DLL values, pos (1-based). Return head after deleting the node at 1-based position pos.",
    starter: `class Solution {
public:
    DLLNode* deleteNode(DLLNode* head, int pos) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    DLLNode* head = __buildDLL(n);
    int pos;
    cin >> pos;
    Solution sol;
    head = sol.deleteNode(head, pos);
    if (head && head->prev != nullptr) { cout << "INVALID_PREV\\n"; return 0; }
    DLLNode* cur = head;
    int guard = 0;
    while (cur && cur->next && guard++ < 100000) {
        if (cur->next->prev != cur) { cout << "INVALID_PREV\\n"; return 0; }
        cur = cur->next;
    }
    __printDLL(head);
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "3\n1 3 4\n3", expected: "1 3" },
      { label: "Sample 2", input: "4\n1 5 2 9\n1", expected: "5 2 9" },
      { label: "Hidden 1", input: "1\n8\n1", expected: "", hidden: true },
      { label: "Hidden 2", input: "4\n10 20 30 40\n2", expected: "10 30 40", hidden: true },
    ],
  },

  288: {
    hint: "Input: n, n DLL values. Reverse the doubly linked list in-place and return the new head.",
    starter: `class Solution {
public:
    DLLNode* reverseDLL(DLLNode* head) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    DLLNode* head = __buildDLL(n);
    Solution sol;
    head = sol.reverseDLL(head);
    if (head && head->prev != nullptr) { cout << "INVALID_PREV\\n"; return 0; }
    DLLNode* cur = head;
    int guard = 0;
    while (cur && cur->next && guard++ < 100000) {
        if (cur->next->prev != cur) { cout << "INVALID_PREV\\n"; return 0; }
        cur = cur->next;
    }
    __printDLL(head);
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "3\n3 4 5", expected: "5 4 3" },
      { label: "Sample 2", input: "1\n10", expected: "10" },
      { label: "Hidden 1", input: "0", expected: "", hidden: true },
      { label: "Hidden 2", input: "5\n1 2 3 4 5", expected: "5 4 3 2 1", hidden: true },
    ],
  },

  289: {
    hint: "Input: n, n list values. Return the middle node (second middle if even length).",
    starter: `class Solution {
public:
    ListNode* middleNode(ListNode* head) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    ListNode* head = __buildList(n);
    Solution sol;
    ListNode* mid = sol.middleNode(head);
    if (!mid) cout << "null\\n";
    else cout << mid->val << '\\n';
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "5\n1 2 3 4 5", expected: "3" },
      { label: "Sample 2", input: "6\n1 2 3 4 5 6", expected: "4" },
      { label: "Hidden 1", input: "1\n99", expected: "99", hidden: true },
      { label: "Hidden 2", input: "2\n7 8", expected: "8", hidden: true },
    ],
  },

  290: {
    hint: "Input: n, n list values. Reverse the singly linked list and return the new head.",
    starter: `class Solution {
public:
    ListNode* reverseList(ListNode* head) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    ListNode* head = __buildList(n);
    Solution sol;
    __printList(sol.reverseList(head));
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "5\n1 2 3 4 5", expected: "5 4 3 2 1" },
      { label: "Sample 2", input: "0", expected: "" },
      { label: "Hidden 1", input: "1\n42", expected: "42", hidden: true },
      { label: "Hidden 2", input: "4\n-1 0 2 5", expected: "5 2 0 -1", hidden: true },
    ],
  },

  291: {
    hint: "Input: n, n list values, pos (-1 = no cycle, 0..n-1 = tail links to index pos). Return true if a cycle exists.",
    starter: `class Solution {
public:
    bool hasCycle(ListNode* head) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<ListNode*> nodes;
    for (int i = 0; i < n; i++) {
        int x; cin >> x;
        nodes.push_back(new ListNode(x));
        if (i) nodes[i - 1]->next = nodes[i];
    }
    int pos; cin >> pos;
    if (n > 0 && pos >= 0 && pos < n) nodes.back()->next = nodes[pos];
    ListNode* head = n ? nodes[0] : nullptr;
    Solution sol;
    cout << (sol.hasCycle(head) ? "true" : "false") << '\\n';
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "4\n3 2 0 -4\n1", expected: "true" },
      { label: "Sample 2", input: "1\n1\n-1", expected: "false" },
      { label: "Hidden 1", input: "1\n1\n0", expected: "true", hidden: true },
      { label: "Hidden 2", input: "0\n-1", expected: "false", hidden: true },
    ],
  },

  292: {
    hint: "Input: n, n list values, pos (-1 = no cycle, 0..n-1 = tail links to pos). Return the cycle entry node (or nullptr).",
    starter: `class Solution {
public:
    ListNode* detectCycle(ListNode* head) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<ListNode*> nodes;
    for (int i = 0; i < n; i++) {
        int x; cin >> x;
        nodes.push_back(new ListNode(x));
        if (i) nodes[i - 1]->next = nodes[i];
    }
    int pos; cin >> pos;
    ListNode* target = nullptr;
    if (n > 0 && pos >= 0 && pos < n) {
        nodes.back()->next = nodes[pos];
        target = nodes[pos];
    }
    ListNode* head = n ? nodes[0] : nullptr;
    Solution sol;
    ListNode* ans = sol.detectCycle(head);
    if (ans != target) cout << "WRONG_NODE\\n";
    else if (!ans) cout << "null\\n";
    else cout << ans->val << '\\n';
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "4\n3 2 0 -4\n1", expected: "2" },
      { label: "Sample 2", input: "2\n1 2\n-1", expected: "null" },
      { label: "Hidden 1", input: "3\n10 20 30\n0", expected: "10", hidden: true },
      { label: "Hidden 2", input: "5\n1 2 3 4 5\n4", expected: "5", hidden: true },
    ],
  },

  293: {
    hint: "Input: n, n list values, pos (-1 = no cycle, 0..n-1 = tail links to pos). Return the number of nodes in the loop (0 if none).",
    starter: `class Solution {
public:
    int countNodesinLoop(ListNode* head) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<ListNode*> nodes;
    for (int i = 0; i < n; i++) {
        int x; cin >> x;
        nodes.push_back(new ListNode(x));
        if (i) nodes[i - 1]->next = nodes[i];
    }
    int pos; cin >> pos;
    if (n > 0 && pos >= 0 && pos < n) nodes.back()->next = nodes[pos];
    ListNode* head = n ? nodes[0] : nullptr;
    Solution sol;
    cout << sol.countNodesinLoop(head) << '\\n';
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "5\n1 2 3 4 5\n2", expected: "3" },
      { label: "Sample 2", input: "3\n1 2 3\n-1", expected: "0" },
      { label: "Hidden 1", input: "1\n7\n0", expected: "1", hidden: true },
      { label: "Hidden 2", input: "6\n1 2 3 4 5 6\n0", expected: "6", hidden: true },
    ],
  },

  294: {
    hint: "Input: n, n list values. Return true if the linked list reads the same forward and backward.",
    starter: `class Solution {
public:
    bool isPalindrome(ListNode* head) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    ListNode* head = __buildList(n);
    Solution sol;
    cout << (sol.isPalindrome(head) ? "true" : "false") << '\\n';
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "4\n1 2 2 1", expected: "true" },
      { label: "Sample 2", input: "2\n1 2", expected: "false" },
      { label: "Hidden 1", input: "5\n1 2 3 2 1", expected: "true", hidden: true },
      { label: "Hidden 2", input: "1\n9", expected: "true", hidden: true },
    ],
  },

  295: {
    hint: "Input: n, n list values. Group all odd-indexed (1-based) nodes followed by even-indexed nodes, keeping order.",
    starter: `class Solution {
public:
    ListNode* oddEvenList(ListNode* head) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    ListNode* head = __buildList(n);
    Solution sol;
    __printList(sol.oddEvenList(head));
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "5\n1 2 3 4 5", expected: "1 3 5 2 4" },
      { label: "Sample 2", input: "7\n2 1 3 5 6 4 7", expected: "2 3 6 7 1 5 4" },
      { label: "Hidden 1", input: "0", expected: "", hidden: true },
      { label: "Hidden 2", input: "2\n10 20", expected: "10 20", hidden: true },
    ],
  },

  296: {
    hint: "Input: len, len list values, n. Remove the n-th node from the end and return the head.",
    starter: `class Solution {
public:
    ListNode* removeNthFromEnd(ListNode* head, int n) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int len;
    if (!(cin >> len)) return 0;
    ListNode* head = __buildList(len);
    int n;
    cin >> n;
    Solution sol;
    __printList(sol.removeNthFromEnd(head, n));
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "5\n1 2 3 4 5\n2", expected: "1 2 3 5" },
      { label: "Sample 2", input: "1\n1\n1", expected: "" },
      { label: "Hidden 1", input: "3\n1 2 3\n3", expected: "2 3", hidden: true },
      { label: "Hidden 2", input: "4\n10 20 30 40\n1", expected: "10 20 30", hidden: true },
    ],
  },

  297: {
    hint: "Input: n, n list values. Delete the middle node (index floor(n/2)) and return the head.",
    starter: `class Solution {
public:
    ListNode* deleteMiddle(ListNode* head) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    ListNode* head = __buildList(n);
    Solution sol;
    __printList(sol.deleteMiddle(head));
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "7\n1 3 4 7 1 2 6", expected: "1 3 4 1 2 6" },
      { label: "Sample 2", input: "2\n1 2", expected: "1" },
      { label: "Hidden 1", input: "1\n5", expected: "", hidden: true },
      { label: "Hidden 2", input: "4\n1 2 3 4", expected: "1 2 4", hidden: true },
    ],
  },

  298: {
    hint: "Input: n, n list values. Sort the linked list in ascending order and return the head.",
    starter: `class Solution {
public:
    ListNode* sortList(ListNode* head) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    ListNode* head = __buildList(n);
    Solution sol;
    __printList(sol.sortList(head));
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "4\n4 2 1 3", expected: "1 2 3 4" },
      { label: "Sample 2", input: "5\n-1 5 3 4 0", expected: "-1 0 3 4 5" },
      { label: "Hidden 1", input: "0", expected: "", hidden: true },
      { label: "Hidden 2", input: "6\n3 1 2 3 2 1", expected: "1 1 2 2 3 3", hidden: true },
    ],
  },

  299: {
    hint: "Input: n, n values in {0, 1, 2}. Sort the linked list of 0s, 1s, and 2s and return the head.",
    starter: `class Solution {
public:
    ListNode* segregate(ListNode* head) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    ListNode* head = __buildList(n);
    Solution sol;
    __printList(sol.segregate(head));
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "8\n1 2 2 1 2 0 2 2", expected: "0 1 1 2 2 2 2 2" },
      { label: "Sample 2", input: "4\n2 2 0 1", expected: "0 1 2 2" },
      { label: "Hidden 1", input: "3\n2 2 2", expected: "2 2 2", hidden: true },
      { label: "Hidden 2", input: "6\n0 2 1 0 2 1", expected: "0 0 1 1 2 2", hidden: true },
    ],
  },

  300: {
    hint: "Input: nA, prefixA, nB, prefixB, nC, sharedTail (0 = no intersection). Return intersection node (or nullptr).",
    starter: `class Solution {
public:
    ListNode* getIntersectionNode(ListNode* headA, ListNode* headB) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int nA;
    if (!(cin >> nA)) return 0;
    ListNode* headA = __buildList(nA);
    int nB; cin >> nB;
    ListNode* headB = __buildList(nB);
    int nC; cin >> nC;
    ListNode* shared = __buildList(nC);
    if (shared) {
        if (!headA) headA = shared;
        else { ListNode* t = headA; while (t->next) t = t->next; t->next = shared; }
        if (!headB) headB = shared;
        else { ListNode* t = headB; while (t->next) t = t->next; t->next = shared; }
    }
    Solution sol;
    ListNode* ans = sol.getIntersectionNode(headA, headB);
    if (ans != shared) cout << "WRONG_NODE\\n";
    else if (!ans) cout << "null\\n";
    else cout << ans->val << '\\n';
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "2\n4 1\n3\n5 6 1\n3\n8 4 5", expected: "8" },
      { label: "Sample 2", input: "3\n2 6 4\n2\n1 5\n0", expected: "null" },
      { label: "Hidden 1", input: "0\n0\n2\n10 20", expected: "10", hidden: true },
      { label: "Hidden 2", input: "1\n1\n4\n9 8 7 6\n1\n99", expected: "99", hidden: true },
    ],
  },

  301: {
    hint: "Input: n, n digits (MSB first). Add 1 to the number represented by the linked list and return head.",
    starter: `class Solution {
public:
    ListNode* addOne(ListNode* head) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    ListNode* head = __buildList(n);
    Solution sol;
    __printList(sol.addOne(head));
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "3\n4 5 6", expected: "4 5 7" },
      { label: "Sample 2", input: "3\n9 9 9", expected: "1 0 0 0" },
      { label: "Hidden 1", input: "1\n0", expected: "1", hidden: true },
      { label: "Hidden 2", input: "4\n1 2 9 9", expected: "1 3 0 0", hidden: true },
    ],
  },

  302: {
    hint: "Input: n1, digits1 (LSB first), n2, digits2 (LSB first). Return sum linked list (LSB first).",
    starter: `class Solution {
public:
    ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n1;
    if (!(cin >> n1)) return 0;
    ListNode* l1 = __buildList(n1);
    int n2; cin >> n2;
    ListNode* l2 = __buildList(n2);
    Solution sol;
    __printList(sol.addTwoNumbers(l1, l2));
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "3\n2 4 3\n3\n5 6 4", expected: "7 0 8" },
      { label: "Sample 2", input: "2\n9 9\n1\n1", expected: "0 0 1" },
      { label: "Hidden 1", input: "1\n0\n1\n0", expected: "0", hidden: true },
      { label: "Hidden 2", input: "7\n9 9 9 9 9 9 9\n4\n9 9 9 9", expected: "8 9 9 9 0 0 0 1", hidden: true },
    ],
  },

  303: {
    hint: "Input: n, n DLL values, key. Delete all occurrences of key from the DLL and return the new head.",
    starter: `class Solution {
public:
    DLLNode* deleteAllOccurOfX(DLLNode* head, int key) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    DLLNode* head = __buildDLL(n);
    int key; cin >> key;
    Solution sol;
    head = sol.deleteAllOccurOfX(head, key);
    if (head && head->prev != nullptr) { cout << "INVALID_PREV\\n"; return 0; }
    DLLNode* cur = head;
    int guard = 0;
    while (cur && cur->next && guard++ < 100000) {
        if (cur->next->prev != cur) { cout << "INVALID_PREV\\n"; return 0; }
        cur = cur->next;
    }
    __printDLL(head);
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "8\n2 2 10 8 4 2 5 2\n2", expected: "10 8 4 5" },
      { label: "Sample 2", input: "2\n1 1\n1", expected: "" },
      { label: "Hidden 1", input: "4\n3 4 5 6\n9", expected: "3 4 5 6", hidden: true },
      { label: "Hidden 2", input: "5\n5 1 5 2 5\n5", expected: "1 2", hidden: true },
    ],
  },

  304: {
    hint: "Input: n, n sorted distinct DLL values, target. Return all pairs (a, b) with a < b summing to target.",
    starter: `class Solution {
public:
    vector<pair<int, int>> findPairsWithGivenSum(DLLNode* head, int target) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    DLLNode* head = __buildDLL(n);
    int target; cin >> target;
    Solution sol;
    vector<pair<int, int>> res = sol.findPairsWithGivenSum(head, target);
    for (auto& p : res) if (p.first > p.second) swap(p.first, p.second);
    sort(res.begin(), res.end());
    if (res.empty()) { cout << "[]\\n"; return 0; }
    for (size_t i = 0; i < res.size(); i++) {
        if (i) cout << ' ';
        cout << '(' << res[i].first << ',' << res[i].second << ')';
    }
    cout << '\\n';
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "7\n1 2 4 5 6 8 9\n7", expected: "(1,6) (2,5)" },
      { label: "Sample 2", input: "3\n1 5 6\n6", expected: "(1,5)" },
      { label: "Hidden 1", input: "4\n1 2 3 4\n10", expected: "[]", hidden: true },
      { label: "Hidden 2", input: "6\n-3 -1 0 2 3 5\n2", expected: "(-3,5) (-1,3) (0,2)", hidden: true },
    ],
  },

  305: {
    hint: "Input: n, n sorted DLL values. Remove duplicate values so each appears once and return head.",
    starter: `class Solution {
public:
    DLLNode* removeDuplicates(DLLNode* head) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    DLLNode* head = __buildDLL(n);
    Solution sol;
    head = sol.removeDuplicates(head);
    if (head && head->prev != nullptr) { cout << "INVALID_PREV\\n"; return 0; }
    DLLNode* cur = head;
    int guard = 0;
    while (cur && cur->next && guard++ < 100000) {
        if (cur->next->prev != cur) { cout << "INVALID_PREV\\n"; return 0; }
        cur = cur->next;
    }
    __printDLL(head);
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "6\n1 1 1 2 3 4", expected: "1 2 3 4" },
      { label: "Sample 2", input: "3\n5 5 5", expected: "5" },
      { label: "Hidden 1", input: "0", expected: "", hidden: true },
      { label: "Hidden 2", input: "6\n1 2 2 3 3 3", expected: "1 2 3", hidden: true },
    ],
  },

  306: {
    hint: "Input: n, n DLL values, k. Reverse DLL in groups of size k (reverse final partial group too).",
    starter: `class Solution {
public:
    DLLNode* reverseInGroups(DLLNode* head, int k) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    DLLNode* head = __buildDLL(n);
    int k; cin >> k;
    Solution sol;
    head = sol.reverseInGroups(head, k);
    if (head && head->prev != nullptr) { cout << "INVALID_PREV\\n"; return 0; }
    DLLNode* cur = head;
    int guard = 0;
    while (cur && cur->next && guard++ < 100000) {
        if (cur->next->prev != cur) { cout << "INVALID_PREV\\n"; return 0; }
        cur = cur->next;
    }
    __printDLL(head);
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "6\n1 2 3 4 5 6\n2", expected: "2 1 4 3 6 5" },
      { label: "Sample 2", input: "5\n1 2 3 4 5\n3", expected: "3 2 1 5 4" },
      { label: "Hidden 1", input: "4\n10 20 30 40\n1", expected: "10 20 30 40", hidden: true },
      { label: "Hidden 2", input: "4\n1 2 3 4\n6", expected: "4 3 2 1", hidden: true },
    ],
  },

  307: {
    hint: "Input: n, n list values, k. Rotate the singly linked list to the right by k places.",
    starter: `class Solution {
public:
    ListNode* rotateRight(ListNode* head, int k) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    ListNode* head = __buildList(n);
    int k; cin >> k;
    Solution sol;
    __printList(sol.rotateRight(head, k));
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "5\n1 2 3 4 5\n2", expected: "4 5 1 2 3" },
      { label: "Sample 2", input: "3\n0 1 2\n4", expected: "2 0 1" },
      { label: "Hidden 1", input: "0\n5", expected: "", hidden: true },
      { label: "Hidden 2", input: "4\n1 2 3 4\n4", expected: "1 2 3 4", hidden: true },
    ],
  },

  308: {
    hint: "Input: n, n list values, k. Reverse nodes in full groups of k (leave trailing < k nodes as-is).",
    starter: `class Solution {
public:
    ListNode* reverseKGroup(ListNode* head, int k) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    ListNode* head = __buildList(n);
    int k; cin >> k;
    Solution sol;
    __printList(sol.reverseKGroup(head, k));
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "5\n1 2 3 4 5\n2", expected: "2 1 4 3 5" },
      { label: "Sample 2", input: "5\n1 2 3 4 5\n3", expected: "3 2 1 4 5" },
      { label: "Hidden 1", input: "6\n1 2 3 4 5 6\n3", expected: "3 2 1 6 5 4", hidden: true },
      { label: "Hidden 2", input: "3\n1 2 3\n5", expected: "1 2 3", hidden: true },
    ],
  },

  309: {
    hint: "Input: n lists; each has m sorted ints linked by bottom. Flatten into one sorted bottom-linked list.",
    starter: `struct FlatNode {
    int data;
    FlatNode* next;
    FlatNode* bottom;
    FlatNode(int x) : data(x), next(nullptr), bottom(nullptr) {}
};

class Solution {
public:
    FlatNode* flatten(FlatNode* root) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    FlatNode* head = nullptr;
    FlatNode* prevCol = nullptr;
    for (int i = 0; i < n; i++) {
        int m; cin >> m;
        FlatNode* colHead = nullptr;
        FlatNode* colTail = nullptr;
        for (int j = 0; j < m; j++) {
            int x; cin >> x;
            FlatNode* node = new FlatNode(x);
            if (!colHead) colHead = colTail = node;
            else { colTail->bottom = node; colTail = node; }
        }
        if (!head) head = colHead;
        else if (prevCol) prevCol->next = colHead;
        if (colHead) prevCol = colHead;
    }
    Solution sol;
    FlatNode* res = sol.flatten(head);
    bool first = true;
    int guard = 0;
    while (res && guard++ < 100000) {
        if (!first) cout << ' ';
        cout << res->data;
        first = false;
        res = res->bottom;
    }
    cout << '\\n';
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "4\n4 5 7 8 30\n2 10 20\n3 19 22 50\n4 28 35 40 45", expected: "5 7 8 10 19 20 22 28 30 35 40 45 50" },
      { label: "Sample 2", input: "2\n2 1 3\n2 2 4", expected: "1 2 3 4" },
      { label: "Hidden 1", input: "0", expected: "", hidden: true },
      { label: "Hidden 2", input: "3\n1 10\n2 1 20\n2 5 15", expected: "1 5 10 15 20", hidden: true },
    ],
  },

  310: {
    hint: "Input: n, then n pairs (val randomIdx, -1=null). Return a deep copy with identical next and random links.",
    starter: `struct RandomNode {
    int val;
    RandomNode* next;
    RandomNode* random;
    RandomNode(int x) : val(x), next(nullptr), random(nullptr) {}
};

class Solution {
public:
    RandomNode* copyRandomList(RandomNode* head) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<RandomNode*> orig(n);
    vector<int> ridx(n);
    unordered_set<RandomNode*> origSet;
    for (int i = 0; i < n; i++) {
        int v, r; cin >> v >> r;
        orig[i] = new RandomNode(v);
        origSet.insert(orig[i]);
        ridx[i] = r;
        if (i) orig[i - 1]->next = orig[i];
    }
    for (int i = 0; i < n; i++) {
        if (ridx[i] >= 0 && ridx[i] < n) orig[i]->random = orig[ridx[i]];
    }
    RandomNode* head = n ? orig[0] : nullptr;
    Solution sol;
    RandomNode* copy = sol.copyRandomList(head);
    vector<RandomNode*> cloned;
    unordered_map<RandomNode*, int> cloneIdx;
    RandomNode* cur = copy;
    int guard = 0;
    while (cur && guard++ <= n + 1) {
        if (origSet.count(cur)) { cout << "SHALLOW_COPY\\n"; return 0; }
        cloneIdx[cur] = (int)cloned.size();
        cloned.push_back(cur);
        cur = cur->next;
    }
    if ((int)cloned.size() != n) { cout << "LENGTH_MISMATCH\\n"; return 0; }
    if (n == 0) { cout << "empty\\n"; return 0; }
    for (int i = 0; i < n; i++) {
        int ri = -1;
        if (cloned[i]->random) {
            auto it = cloneIdx.find(cloned[i]->random);
            if (it == cloneIdx.end()) { cout << "INVALID_RANDOM\\n"; return 0; }
            ri = it->second;
        }
        if (i) cout << ' ';
        cout << cloned[i]->val << ':' << ri;
    }
    cout << '\\n';
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "5\n7 -1\n13 0\n11 4\n10 2\n1 0", expected: "7:-1 13:0 11:4 10:2 1:0" },
      { label: "Sample 2", input: "2\n1 1\n2 1", expected: "1:1 2:1" },
      { label: "Hidden 1", input: "0", expected: "empty", hidden: true },
      { label: "Hidden 2", input: "3\n3 -1\n3 0\n3 -1", expected: "3:-1 3:0 3:-1", hidden: true },
    ],
  },

  // ── Step 7: Recursion [PatternWise] (26) ──────────────────────────────────
  320: {
    hint: "Input: one line string s (may have leading spaces). Parse 32-bit signed int (clamped to INT_MIN..INT_MAX).",
    starter: `class Solution {
public:
    int myAtoi(string s) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    getline(cin, s);
    if (!s.empty() && s.back() == '\\r') s.pop_back();
    Solution sol;
    cout << sol.myAtoi(s) << '\\n';
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "   -42", expected: "-42" },
      { label: "Sample 2", input: "4193 with words", expected: "4193" },
      { label: "Hidden 1", input: "99999999999999", expected: "2147483647", hidden: true },
      { label: "Hidden 2", input: "   -91283472332", expected: "-2147483648", hidden: true },
    ],
  },

  321: {
    hint: "Input: double x, int n. Return x raised to the power n (printed to 5 decimal places).",
    starter: `class Solution {
public:
    double myPow(double x, int n) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    double x;
    int n;
    if (!(cin >> x >> n)) return 0;
    Solution sol;
    cout << fixed << setprecision(5) << sol.myPow(x, n) << '\\n';
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "2.0 10", expected: "1024.00000" },
      { label: "Sample 2", input: "2.0 -2", expected: "0.25000" },
      { label: "Hidden 1", input: "2.1 3", expected: "9.26100", hidden: true },
      { label: "Hidden 2", input: "1.0 -2147483648", expected: "1.00000", hidden: true },
    ],
  },

  322: {
    hint: "Input: long long n. Count good digit strings of length n modulo 10^9+7.",
    starter: `class Solution {
public:
    int countGoodNumbers(long long n) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    if (!(cin >> n)) return 0;
    Solution sol;
    cout << sol.countGoodNumbers(n) << '\\n';
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "1", expected: "5" },
      { label: "Sample 2", input: "4", expected: "400" },
      { label: "Hidden 1", input: "5", expected: "2000", hidden: true },
      { label: "Hidden 2", input: "50", expected: "564908303", hidden: true },
    ],
  },

  323: {
    hint: "Input: n, n ints (bottom to top). Sort stack in-place so largest element is on top.",
    starter: `class Solution {
public:
    void sortStack(stack<int>& st) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    stack<int> st;
    for (int i = 0; i < n; i++) { int x; cin >> x; st.push(x); }
    Solution sol;
    sol.sortStack(st);
    bool first = true;
    while (!st.empty()) {
        if (!first) cout << ' ';
        cout << st.top();
        st.pop();
        first = false;
    }
    cout << '\\n';
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "3\n3 2 1", expected: "3 2 1" },
      { label: "Sample 2", input: "5\n11 2 32 3 41", expected: "41 32 11 3 2" },
      { label: "Hidden 1", input: "1\n7", expected: "7", hidden: true },
      { label: "Hidden 2", input: "6\n-5 0 3 -5 2 10", expected: "10 3 2 0 -5 -5", hidden: true },
    ],
  },

  324: {
    hint: "Input: n, n ints (bottom to top). Reverse the stack in-place; driver prints top to bottom.",
    starter: `class Solution {
public:
    void reverseStack(stack<int>& st) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    stack<int> st;
    for (int i = 0; i < n; i++) { int x; cin >> x; st.push(x); }
    Solution sol;
    sol.reverseStack(st);
    bool first = true;
    while (!st.empty()) {
        if (!first) cout << ' ';
        cout << st.top();
        st.pop();
        first = false;
    }
    cout << '\\n';
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "4\n1 2 3 4", expected: "1 2 3 4" },
      { label: "Sample 2", input: "1\n9", expected: "9" },
      { label: "Hidden 1", input: "5\n10 20 30 40 50", expected: "10 20 30 40 50", hidden: true },
      { label: "Hidden 2", input: "3\n-1 0 5", expected: "-1 0 5", hidden: true },
    ],
  },

  325: {
    hint: "Input: n. Return all binary strings of length n with no consecutive '1's (order-independent).",
    starter: `class Solution {
public:
    vector<string> generateBinaryStrings(int n) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    Solution sol;
    vector<string> res = sol.generateBinaryStrings(n);
    sort(res.begin(), res.end());
    __printStrVec(res);
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "3", expected: "000 001 010 100 101" },
      { label: "Sample 2", input: "2", expected: "00 01 10" },
      { label: "Hidden 1", input: "1", expected: "0 1", hidden: true },
      { label: "Hidden 2", input: "4", expected: "0000 0001 0010 0100 0101 1000 1001 1010", hidden: true },
    ],
  },

  326: {
    hint: "Input: n. Return all valid combinations of n pairs of balanced parentheses (order-independent).",
    starter: `class Solution {
public:
    vector<string> generateParenthesis(int n) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    Solution sol;
    vector<string> res = sol.generateParenthesis(n);
    sort(res.begin(), res.end());
    __printStrVec(res);
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "3", expected: "((())) (()()) (())() ()(()) ()()()" },
      { label: "Sample 2", input: "1", expected: "()" },
      { label: "Hidden 1", input: "2", expected: "(()) ()()", hidden: true },
      { label: "Hidden 2", input: "4", expected: "(((()))) ((()())) ((())()) ((()))() (()(())) (()()()) (()())() (())(()) (())()() ()((())) ()(()()) ()(())() ()()(()) ()()()()", hidden: true },
    ],
  },

  327: {
    hint: "Input: n, n distinct ints. Return all possible subsets (power set, order-independent).",
    starter: `class Solution {
public:
    vector<vector<int>> subsets(vector<int>& nums) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<int> nums = __readVec(n);
    Solution sol;
    vector<vector<int>> res = sol.subsets(nums);
    for (auto& v : res) sort(v.begin(), v.end());
    sort(res.begin(), res.end());
    for (const auto& v : res) {
        cout << '[';
        for (size_t i = 0; i < v.size(); i++) {
            if (i) cout << ',';
            cout << v[i];
        }
        cout << "]\\n";
    }
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "3\n1 2 3", expected: "[]\n[1]\n[1,2]\n[1,2,3]\n[1,3]\n[2]\n[2,3]\n[3]" },
      { label: "Sample 2", input: "1\n0", expected: "[]\n[0]" },
      { label: "Hidden 1", input: "0", expected: "[]", hidden: true },
      { label: "Hidden 2", input: "2\n-1 4", expected: "[]\n[-1]\n[-1,4]\n[4]", hidden: true },
    ],
  },

  328: {
    hint: "Input: n, n ints, k. Return the count of all subsequences whose elements sum to k.",
    starter: `class Solution {
public:
    int countSubsequences(vector<int>& arr, int k) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<int> arr = __readVec(n);
    int k; cin >> k;
    Solution sol;
    cout << sol.countSubsequences(arr, k) << '\\n';
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "3\n1 2 1\n2", expected: "2" },
      { label: "Sample 2", input: "3\n1 2 3\n5", expected: "1" },
      { label: "Hidden 1", input: "4\n2 2 2 2\n4", expected: "6", hidden: true },
      { label: "Hidden 2", input: "3\n0 0 1\n1", expected: "4", hidden: true },
    ],
  },

  329: {
    hint: "Input: n, n ints, k. Return true if any non-empty subsequence sums to k, else false.",
    starter: `class Solution {
public:
    bool checkSubsequenceSum(vector<int>& arr, int k) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<int> arr = __readVec(n);
    int k; cin >> k;
    Solution sol;
    cout << (sol.checkSubsequenceSum(arr, k) ? "true" : "false") << '\\n';
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "7\n10 1 2 7 6 1 5\n8", expected: "true" },
      { label: "Sample 2", input: "3\n2 4 6\n5", expected: "false" },
      { label: "Hidden 1", input: "5\n4 3 5 2 8\n1", expected: "false", hidden: true },
      { label: "Hidden 2", input: "4\n3 34 4 12\n9", expected: "false", hidden: true },
    ],
  },

  330: {
    hint: "Input: n, n distinct positive ints, target. Return all unique combinations summing to target (reuse allowed).",
    starter: `class Solution {
public:
    vector<vector<int>> combinationSum(vector<int>& candidates, int target) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<int> c = __readVec(n);
    int target; cin >> target;
    Solution sol;
    vector<vector<int>> res = sol.combinationSum(c, target);
    if (res.empty()) { cout << "[]\\n"; return 0; }
    for (auto& v : res) sort(v.begin(), v.end());
    sort(res.begin(), res.end());
    for (const auto& v : res) {
        cout << '[';
        for (size_t i = 0; i < v.size(); i++) {
            if (i) cout << ',';
            cout << v[i];
        }
        cout << "]\\n";
    }
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "4\n2 3 6 7\n7", expected: "[2,2,3]\n[7]" },
      { label: "Sample 2", input: "3\n2 3 5\n8", expected: "[2,2,2,2]\n[2,3,3]\n[3,5]" },
      { label: "Hidden 1", input: "1\n2\n1", expected: "[]", hidden: true },
      { label: "Hidden 2", input: "3\n2 4 6\n6", expected: "[2,2,2]\n[2,4]\n[6]", hidden: true },
    ],
  },

  331: {
    hint: "Input: n, n positive ints (may repeat), target. Return unique combinations summing to target (use each index once).",
    starter: `class Solution {
public:
    vector<vector<int>> combinationSum2(vector<int>& candidates, int target) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<int> c = __readVec(n);
    int target; cin >> target;
    Solution sol;
    vector<vector<int>> res = sol.combinationSum2(c, target);
    if (res.empty()) { cout << "[]\\n"; return 0; }
    for (auto& v : res) sort(v.begin(), v.end());
    sort(res.begin(), res.end());
    for (const auto& v : res) {
        cout << '[';
        for (size_t i = 0; i < v.size(); i++) {
            if (i) cout << ',';
            cout << v[i];
        }
        cout << "]\\n";
    }
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "7\n10 1 2 7 6 1 5\n8", expected: "[1,1,6]\n[1,2,5]\n[1,7]\n[2,6]" },
      { label: "Sample 2", input: "5\n2 5 2 1 2\n5", expected: "[1,2,2]\n[5]" },
      { label: "Hidden 1", input: "3\n3 4 5\n2", expected: "[]", hidden: true },
      { label: "Hidden 2", input: "4\n1 1 1 1\n2", expected: "[1,1]", hidden: true },
    ],
  },

  332: {
    hint: "Input: n, n ints. Return sums of all 2^n subsets (driver sorts ascending).",
    starter: `class Solution {
public:
    vector<int> subsetSums(vector<int>& arr) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<int> arr = __readVec(n);
    Solution sol;
    vector<int> res = sol.subsetSums(arr);
    sort(res.begin(), res.end());
    __printVec(res);
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "2\n2 3", expected: "0 2 3 5" },
      { label: "Sample 2", input: "3\n5 2 1", expected: "0 1 2 3 5 6 7 8" },
      { label: "Hidden 1", input: "1\n0", expected: "0 0", hidden: true },
      { label: "Hidden 2", input: "2\n-1 2", expected: "-1 0 1 2", hidden: true },
    ],
  },

  333: {
    hint: "Input: n, n ints (may contain duplicates). Return all unique subsets (order-independent).",
    starter: `class Solution {
public:
    vector<vector<int>> subsetsWithDup(vector<int>& nums) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<int> nums = __readVec(n);
    Solution sol;
    vector<vector<int>> res = sol.subsetsWithDup(nums);
    for (auto& v : res) sort(v.begin(), v.end());
    sort(res.begin(), res.end());
    for (const auto& v : res) {
        cout << '[';
        for (size_t i = 0; i < v.size(); i++) {
            if (i) cout << ',';
            cout << v[i];
        }
        cout << "]\\n";
    }
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "3\n1 2 2", expected: "[]\n[1]\n[1,2]\n[1,2,2]\n[2]\n[2,2]" },
      { label: "Sample 2", input: "1\n0", expected: "[]\n[0]" },
      { label: "Hidden 1", input: "3\n4 4 4", expected: "[]\n[4]\n[4,4]\n[4,4,4]", hidden: true },
      { label: "Hidden 2", input: "3\n2 1 2", expected: "[]\n[1]\n[1,2]\n[1,2,2]\n[2]\n[2,2]", hidden: true },
    ],
  },

  334: {
    hint: "Input: k, n. Return all unique combinations of k distinct digits from 1..9 that sum to n.",
    starter: `class Solution {
public:
    vector<vector<int>> combinationSum3(int k, int n) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, n;
    if (!(cin >> k >> n)) return 0;
    Solution sol;
    vector<vector<int>> res = sol.combinationSum3(k, n);
    if (res.empty()) { cout << "[]\\n"; return 0; }
    for (auto& v : res) sort(v.begin(), v.end());
    sort(res.begin(), res.end());
    for (const auto& v : res) {
        cout << '[';
        for (size_t i = 0; i < v.size(); i++) {
            if (i) cout << ',';
            cout << v[i];
        }
        cout << "]\\n";
    }
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "3 7", expected: "[1,2,4]" },
      { label: "Sample 2", input: "3 9", expected: "[1,2,6]\n[1,3,5]\n[2,3,4]" },
      { label: "Hidden 1", input: "4 1", expected: "[]", hidden: true },
      { label: "Hidden 2", input: "2 17", expected: "[8,9]", hidden: true },
    ],
  },

  335: {
    hint: "Input: digits string ('2'-'9', may be empty). Return all possible letter combinations (order-independent).",
    starter: `class Solution {
public:
    vector<string> letterCombinations(string digits) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string digits;
    getline(cin, digits);
    if (!digits.empty() && digits.back() == '\\r') digits.pop_back();
    Solution sol;
    vector<string> res = sol.letterCombinations(digits);
    sort(res.begin(), res.end());
    __printStrVec(res);
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "23", expected: "ad ae af bd be bf cd ce cf" },
      { label: "Sample 2", input: "", expected: "" },
      { label: "Hidden 1", input: "2", expected: "a b c", hidden: true },
      { label: "Hidden 2", input: "79", expected: "pw px py pz qw qx qy qz rw rx ry rz sw sx sy sz", hidden: true },
    ],
  },

  336: {
    hint: "Input: string s. Return all partitions of s where every substring is a palindrome (order-independent).",
    starter: `class Solution {
public:
    vector<vector<string>> partition(string s) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    if (!(cin >> s)) return 0;
    Solution sol;
    vector<vector<string>> res = sol.partition(s);
    sort(res.begin(), res.end());
    for (const auto& v : res) {
        cout << '[';
        for (size_t i = 0; i < v.size(); i++) {
            if (i) cout << ',';
            cout << v[i];
        }
        cout << "]\\n";
    }
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "aab", expected: "[a,a,b]\n[aa,b]" },
      { label: "Sample 2", input: "a", expected: "[a]" },
      { label: "Hidden 1", input: "aba", expected: "[a,b,a]\n[aba]", hidden: true },
      { label: "Hidden 2", input: "aaa", expected: "[a,a,a]\n[a,aa]\n[aa,a]\n[aaa]", hidden: true },
    ],
  },

  337: {
    hint: "Input: r, c, r*c grid characters, target word. Return true if word exists via adjacent cells without reuse.",
    starter: `class Solution {
public:
    bool exist(vector<vector<char>>& board, string word) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    if (!(cin >> r >> c)) return 0;
    vector<vector<char>> board(r, vector<char>(c));
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) cin >> board[i][j];
    string word; cin >> word;
    Solution sol;
    cout << (sol.exist(board, word) ? "true" : "false") << '\\n';
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "3 4\nA B C E\nS F C S\nA D E E\nABCCED", expected: "true" },
      { label: "Sample 2", input: "3 4\nA B C E\nS F C S\nA D E E\nABCB", expected: "false" },
      { label: "Hidden 1", input: "3 4\nA B C E\nS F C S\nA D E E\nSEE", expected: "true", hidden: true },
      { label: "Hidden 2", input: "1 1\na\na", expected: "true", hidden: true },
    ],
  },

  338: {
    hint: "Input: n. Return all distinct N-Queens board configurations using 'Q' and '.' (order-independent).",
    starter: `class Solution {
public:
    vector<vector<string>> solveNQueens(int n) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    Solution sol;
    vector<vector<string>> res = sol.solveNQueens(n);
    if (res.empty()) { cout << "[]\\n"; return 0; }
    sort(res.begin(), res.end());
    for (const auto& board : res) {
        cout << '[';
        for (size_t i = 0; i < board.size(); i++) {
            if (i) cout << ',';
            cout << board[i];
        }
        cout << "]\\n";
    }
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "4", expected: "[..Q.,Q...,...Q,.Q..]\n[.Q..,...Q,Q...,..Q.]" },
      { label: "Sample 2", input: "1", expected: "[Q]" },
      { label: "Hidden 1", input: "3", expected: "[]", hidden: true },
      { label: "Hidden 2", input: "2", expected: "[]", hidden: true },
    ],
  },

  339: {
    hint: "Input: n, n*n binary maze. Return all D/L/R/U paths from (0,0) to (n-1,n-1) (order-independent).",
    starter: `class Solution {
public:
    vector<string> findPath(vector<vector<int>>& maze) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<vector<int>> maze = __readMat(n, n);
    Solution sol;
    vector<string> res = sol.findPath(maze);
    sort(res.begin(), res.end());
    __printStrVec(res);
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "4\n1 0 0 0\n1 1 0 1\n1 1 0 0\n0 1 1 1", expected: "DDRDRR DRDDRR" },
      { label: "Sample 2", input: "2\n1 0\n0 1", expected: "" },
      { label: "Hidden 1", input: "2\n1 1\n1 1", expected: "DR RD", hidden: true },
      { label: "Hidden 2", input: "2\n0 1\n1 1", expected: "", hidden: true },
    ],
  },

  340: {
    hint: "Input: s, m, m dictionary words. Return true if s can be segmented into a sequence of dictionary words.",
    starter: `class Solution {
public:
    bool wordBreak(string s, vector<string>& wordDict) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    if (!(cin >> s)) return 0;
    int m; cin >> m;
    vector<string> dict = __readStrVec(m);
    Solution sol;
    cout << (sol.wordBreak(s, dict) ? "true" : "false") << '\\n';
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "leetcode\n2\nleet code", expected: "true" },
      { label: "Sample 2", input: "catsandog\n5\ncats dog sand and cat", expected: "false" },
      { label: "Hidden 1", input: "applepenapple\n2\napple pen", expected: "true", hidden: true },
      { label: "Hidden 2", input: "cars\n3\ncar ca rs", expected: "true", hidden: true },
    ],
  },

  341: {
    hint: "Input: v, e, m, then e undirected edges (u w). Return true if graph is colorable with at most m colors.",
    starter: `class Solution {
public:
    bool graphColoring(int v, vector<pair<int, int>>& edges, int m) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int v, e, m;
    if (!(cin >> v >> e >> m)) return 0;
    vector<pair<int, int>> edges(e);
    for (int i = 0; i < e; i++) cin >> edges[i].first >> edges[i].second;
    Solution sol;
    cout << (sol.graphColoring(v, edges, m) ? "true" : "false") << '\\n';
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "4 5 3\n0 1\n1 2\n2 3\n3 0\n0 2", expected: "true" },
      { label: "Sample 2", input: "4 6 3\n0 1\n0 2\n0 3\n1 2\n1 3\n2 3", expected: "false" },
      { label: "Hidden 1", input: "3 3 2\n0 1\n1 2\n2 0", expected: "false", hidden: true },
      { label: "Hidden 2", input: "4 4 2\n0 1\n1 2\n2 3\n3 0", expected: "true", hidden: true },
    ],
  },

  342: {
    hint: "Input: string s. Return the minimum number of cuts needed for a palindrome partitioning of s.",
    starter: `class Solution {
public:
    int minCut(string s) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    if (!(cin >> s)) return 0;
    Solution sol;
    cout << sol.minCut(s) << '\\n';
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "aab", expected: "1" },
      { label: "Sample 2", input: "aba", expected: "0" },
      { label: "Hidden 1", input: "a", expected: "0", hidden: true },
      { label: "Hidden 2", input: "abcbm", expected: "2", hidden: true },
    ],
  },

  343: {
    hint: "Input: n, k (1-indexed). Return the k-th lexicographical permutation of digits 1..n.",
    starter: `class Solution {
public:
    string getPermutation(int n, int k) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    if (!(cin >> n >> k)) return 0;
    Solution sol;
    cout << sol.getPermutation(n, k) << '\\n';
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "3 3", expected: "213" },
      { label: "Sample 2", input: "4 9", expected: "2314" },
      { label: "Hidden 1", input: "1 1", expected: "1", hidden: true },
      { label: "Hidden 2", input: "3 6", expected: "321", hidden: true },
    ],
  },

  344: {
    hint: "Input: n, n distinct ints. Return all possible permutations (order-independent).",
    starter: `class Solution {
public:
    vector<vector<int>> permute(vector<int>& nums) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<int> nums = __readVec(n);
    Solution sol;
    vector<vector<int>> res = sol.permute(nums);
    sort(res.begin(), res.end());
    for (const auto& v : res) {
        cout << '[';
        for (size_t i = 0; i < v.size(); i++) {
            if (i) cout << ',';
            cout << v[i];
        }
        cout << "]\\n";
    }
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "3\n1 2 3", expected: "[1,2,3]\n[1,3,2]\n[2,1,3]\n[2,3,1]\n[3,1,2]\n[3,2,1]" },
      { label: "Sample 2", input: "2\n0 1", expected: "[0,1]\n[1,0]" },
      { label: "Hidden 1", input: "1\n5", expected: "[5]", hidden: true },
      { label: "Hidden 2", input: "2\n-1 2", expected: "[-1,2]\n[2,-1]", hidden: true },
    ],
  },

  345: {
    hint: "Input: n nodes; for each node i, deg followed by deg neighbors. Return all paths from 0 to n-1 in the DAG.",
    starter: `class Solution {
public:
    vector<vector<int>> allPathsSourceTarget(vector<vector<int>>& graph) {
        // Write your code here
        
    }
};`,
    driver: `int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    if (!(cin >> n)) return 0;
    vector<vector<int>> graph(n);
    for (int i = 0; i < n; i++) {
        int d; cin >> d;
        graph[i] = __readVec(d);
    }
    Solution sol;
    vector<vector<int>> res = sol.allPathsSourceTarget(graph);
    if (res.empty()) { cout << "[]\\n"; return 0; }
    sort(res.begin(), res.end());
    for (const auto& v : res) {
        cout << '[';
        for (size_t i = 0; i < v.size(); i++) {
            if (i) cout << ',';
            cout << v[i];
        }
        cout << "]\\n";
    }
    return 0;
}`,
    testcases: [
      { label: "Sample 1", input: "4\n2 1 2\n1 3\n1 3\n0", expected: "[0,1,3]\n[0,2,3]" },
      { label: "Sample 2", input: "5\n3 4 3 1\n3 3 2 4\n1 3\n1 4\n0", expected: "[0,1,2,3,4]\n[0,1,3,4]\n[0,1,4]\n[0,3,4]\n[0,4]" },
      { label: "Hidden 1", input: "2\n1 1\n0", expected: "[0,1]", hidden: true },
      { label: "Hidden 2", input: "3\n0\n1 2\n0", expected: "[]", hidden: true },
    ],
  },
};
