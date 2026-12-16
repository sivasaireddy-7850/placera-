export const softwareDevRoles = [
  {
    name: "Software Engineer / SDE",
    slug: "software-engineer-sde",
    category: "Software Development",
    description: "Master data structures, algorithms, object-oriented programming, and system design to build scalable software systems.",
    difficulty: "HARD",
    estimatedTime: "6 Months",
    skills: "DSA, System Design, OOP, Java, Python, C++",
    stages: [
      {
        name: "Stage 1: Data Structures & Algorithms",
        concepts: [
          {
            name: "Arrays & Strings",
            slug: "arrays-and-strings",
            reqPractice: true,
            reqAssignment: false,
            lesson: {
              title: "Arrays & Strings — Foundation of DSA",
              introduction: "An array is a contiguous block of memory that stores elements of the same type, accessed by index in O(1) time. A string is essentially an array of characters. Together, they form the most commonly tested data structures in coding interviews.\n\nUnderstanding how arrays allocate memory, how insertion/deletion costs O(n) due to shifting, and how strings behave (immutable in Java/Python, mutable in C++) is critical for every software engineer.",
              simpleExplanation: "An array is like a row of numbered lockers. You can instantly open locker #5 without checking lockers 1-4. But if you want to insert a new locker in the middle, you have to shift everything after it.",
              whyItIsUsed: "Arrays provide the fastest random access (O(1)) of any data structure. Strings are the foundation of text processing, parsing, and pattern matching. Nearly every real-world application — from databases to search engines — relies on efficient array and string manipulation.",
              realWorldAnalogy: "Think of a bookshelf where books are arranged by number. Grabbing book #7 is instant. But inserting a new book at position 3 means sliding books 3-end one slot to the right — that's the O(n) cost of array insertion.",
              syntax: "// Java\nint[] arr = new int[5];\nString s = \"hello\";\n\n// Python\narr = [1, 2, 3, 4, 5]\ns = \"hello\"\n\n// C++\nint arr[5] = {1, 2, 3, 4, 5};\nstring s = \"hello\";",
              explanation: "Arrays store elements in contiguous memory locations. This means accessing any element by index takes O(1) time — the CPU calculates the memory address as base_address + (index × element_size). However, inserting or deleting elements (except at the end) requires shifting subsequent elements, costing O(n).\n\nStrings in Java and Python are immutable: every concatenation creates a new string object. Concatenating n characters one by one costs O(n²) total because each step copies the existing string. Use StringBuilder (Java) or join() (Python) for O(n) string building.\n\nKey techniques for array/string problems include the Two-Pointer technique (using left/right pointers to solve problems in O(n)), and the Sliding Window technique (maintaining a window of elements to find subarrays matching a condition).",
              examples: "Two-pointer example: To check if a string is a palindrome, set left=0 and right=len-1. Compare characters at both pointers, moving inward. If all match, it's a palindrome.\n\nSliding window example: To find the maximum sum subarray of size k, compute the first window sum, then slide right — add the new element and subtract the leftmost.",
              codeExamples: "// Reverse a string in-place (Two-pointer)\npublic void reverse(char[] s) {\n    int l = 0, r = s.length - 1;\n    while (l < r) {\n        char tmp = s[l];\n        s[l] = s[r];\n        s[r] = tmp;\n        l++; r--;\n    }\n}\n\n// Python: Maximum subarray sum of size k (Sliding Window)\ndef max_sum_k(arr, k):\n    window = sum(arr[:k])\n    best = window\n    for i in range(k, len(arr)):\n        window += arr[i] - arr[i - k]\n        best = max(best, window)\n    return best",
              output: "reverse(['h','e','l','l','o']) → ['o','l','l','e','h']\nmax_sum_k([1,4,2,10,2,3,1,0,20], 4) → 24",
              stepByStep: "1. Understand the problem constraints (sorted? duplicates? in-place?).\n2. Choose a technique: brute force, two-pointer, sliding window, or hash map.\n3. Handle edge cases: empty array, single element, all duplicates.\n4. Analyze time and space complexity.\n5. Optimize if needed (e.g., replace O(n²) brute force with O(n) hash map).",
              keyConcepts: "- O(1) random access by index\n- O(n) insertion/deletion (shifting required)\n- String immutability in Java/Python\n- Two-pointer technique for in-place operations\n- Sliding window for subarray problems\n- StringBuilder/join() for efficient string building",
              memoryTrick: "Arrays are Fast Readers (O(1) access) but Slow Movers (O(n) insert). Think 'FR-SM'.",
              commonMistakes: "1. Off-by-one errors: using <= instead of < in loop bounds.\n2. Concatenating strings in a loop in Java/Python — use StringBuilder or ''.join().\n3. Not handling empty arrays or null inputs.\n4. Forgetting that negative indices work in Python but throw exceptions in Java.",
              interviewPoints: "Q: What's the time complexity of finding an element in an unsorted array? A: O(n) — must scan linearly.\nQ: How would you find two numbers that sum to a target? A: Sort + two-pointer O(n log n), or hash map O(n).\nQ: Why is string concatenation in a loop O(n²)? A: Each concat copies the entire existing string.",
              summary: "- Arrays: contiguous memory, O(1) access, O(n) insert/delete\n- Strings: character arrays, often immutable\n- Two-pointer: solve in-place problems efficiently\n- Sliding window: find optimal subarrays\n- Always check edge cases: empty, single element, duplicates",
              notes: "Practice: LeetCode Two Sum, Valid Palindrome, Maximum Subarray, Container With Most Water.",
              resources: "[LeetCode Arrays 101](https://leetcode.com/explore/learn/card/fun-with-arrays/)\n[NeetCode Arrays & Hashing](https://neetcode.io/roadmap)"
            },
            mcqs: [
              { question: "What is the time complexity of accessing element at index i in an array?", optionA: "O(1)", optionB: "O(n)", optionC: "O(log n)", optionD: "O(n²)", correctAnswer: "A", explanation: "Arrays provide O(1) random access because the memory address is calculated as base + (i × size).", difficulty: "EASY" },
              { question: "Why does inserting at the beginning of an array cost O(n)?", optionA: "The array must be resized", optionB: "All elements must be shifted right by one position", optionC: "The element must be searched first", optionD: "It requires sorting", correctAnswer: "B", explanation: "To maintain contiguous order, every element after the insertion point must shift one position right.", difficulty: "MEDIUM" },
              { question: "In Java, what is the time complexity of building a string by concatenating one character at a time in a loop of n iterations?", optionA: "O(n)", optionB: "O(n log n)", optionC: "O(n²)", optionD: "O(1)", correctAnswer: "C", explanation: "Java strings are immutable. Each concatenation creates a new string by copying the old one. Total work: 1+2+3+...+n = O(n²).", difficulty: "HARD" }
            ],
            practice: { title: "Two Sum", description: "Given an array of integers and a target sum, return the indices of two numbers that add up to the target. Each input has exactly one solution.", difficulty: "EASY", topic: "Arrays", input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", examples: "Input: [3,2,4], target=6 → Output: [1,2]", expectedBehavior: "Return two indices whose values sum to target", constraints: "2 <= nums.length <= 10000", sourceType: "NATIVE", isLeetCode: false },
            assignment: null
          },
          {
            name: "Linked Lists",
            slug: "linked-lists",
            reqPractice: true,
            reqAssignment: false,
            lesson: {
              title: "Linked Lists — Dynamic Data Structures",
              introduction: "A linked list is a sequence of nodes where each node contains data and a pointer (reference) to the next node. Unlike arrays, linked lists do not use contiguous memory — nodes can be scattered anywhere in memory.\n\nThis makes insertion and deletion at any known position O(1) (just re-point references), but accessing the nth element requires O(n) traversal since there's no index-based access.",
              simpleExplanation: "Imagine a treasure hunt where each clue tells you where to find the next clue. You can't jump directly to clue #5 — you must follow from clue #1. That's a linked list: each node points to the next one.",
              whyItIsUsed: "Linked lists excel when you need frequent insertions/deletions at arbitrary positions (e.g., implementing LRU caches, undo systems). They don't waste memory on unused capacity like dynamic arrays do.",
              realWorldAnalogy: "A train where each car (node) is connected to the next by a coupler (pointer). Adding or removing a car in the middle just requires uncoupling and recoupling — no need to shift the entire train.",
              syntax: "// Java\nclass ListNode {\n    int val;\n    ListNode next;\n    ListNode(int val) { this.val = val; }\n}\n\n# Python\nclass ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next",
              explanation: "Singly linked lists have nodes pointing only forward. Doubly linked lists have both next and prev pointers, allowing traversal in both directions.\n\nCommon operations:\n- Traversal: Start at head, follow .next until null → O(n)\n- Insert at head: Create new node, point it to old head, update head → O(1)\n- Insert at position: Traverse to position-1, re-point references → O(n) to find + O(1) to insert\n- Delete: Find the node before the target, skip over target by pointing to target.next → O(1) once found\n\nThe 'dummy head' technique simplifies edge cases: create a fake node before the real head so you never have to special-case head operations.",
              examples: "Reversing a linked list: Use three pointers (prev, curr, next). At each step: save next, point curr.next to prev, advance prev and curr.\n\nDetecting a cycle: Use Floyd's algorithm — slow pointer moves 1 step, fast moves 2 steps. If they meet, there's a cycle.",
              codeExamples: "# Python: Reverse a linked list\ndef reverse(head):\n    prev = None\n    curr = head\n    while curr:\n        nxt = curr.next\n        curr.next = prev\n        prev = curr\n        curr = nxt\n    return prev\n\n# Detect cycle (Floyd's)\ndef has_cycle(head):\n    slow = fast = head\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n        if slow == fast:\n            return True\n    return False",
              output: "reverse(1→2→3→4) → 4→3→2→1\nhas_cycle(1→2→3→2) → True",
              stepByStep: "1. Draw the nodes and pointers on paper before coding.\n2. Identify if you need singly or doubly linked list.\n3. Use a dummy head node to simplify edge cases.\n4. For reversal: track prev, curr, next pointers.\n5. For cycle detection: use slow/fast (Floyd's tortoise and hare).",
              keyConcepts: "- Nodes store data + pointer to next\n- O(1) insert/delete at known position\n- O(n) access (no random access)\n- Singly vs Doubly linked\n- Dummy head simplifies edge cases\n- Floyd's cycle detection algorithm",
              memoryTrick: "Linked lists are Fast Inserters but Slow Finders — the opposite of arrays. 'FI-SF' vs arrays' 'FR-SM'.",
              commonMistakes: "1. Losing reference to the rest of the list when re-pointing (always save .next before modifying).\n2. Not handling null/empty list.\n3. Forgetting to update both next and prev in doubly linked lists.\n4. Infinite loops when cycle detection is missing.",
              interviewPoints: "Q: When would you use a linked list over an array? A: When you need frequent O(1) insertions/deletions at arbitrary positions and don't need random access.\nQ: How do you find the middle of a linked list in one pass? A: Slow/fast pointer — when fast reaches the end, slow is at the middle.",
              summary: "- Nodes with data + next pointer\n- O(1) insert/delete, O(n) access\n- Reverse using prev/curr/next\n- Detect cycles with Floyd's algorithm\n- Use dummy head for cleaner code",
              notes: "Practice: Reverse Linked List, Merge Two Sorted Lists, Linked List Cycle, Remove Nth Node From End.",
              resources: "[Visualgo Linked List](https://visualgo.net/en/list)"
            },
            mcqs: [
              { question: "What is the time complexity of accessing the nth element in a singly linked list?", optionA: "O(1)", optionB: "O(n)", optionC: "O(log n)", optionD: "O(n²)", correctAnswer: "B", explanation: "There is no index-based access. You must traverse from the head, following n pointers.", difficulty: "EASY" },
              { question: "In Floyd's cycle detection, how do the two pointers move?", optionA: "Both move 1 step at a time", optionB: "Slow moves 1 step, fast moves 2 steps", optionC: "Both move 2 steps at a time", optionD: "Slow moves 2, fast moves 3", correctAnswer: "B", explanation: "The slow pointer advances 1 node per iteration, the fast pointer advances 2. If there's a cycle, they will eventually meet.", difficulty: "MEDIUM" },
              { question: "What advantage does a doubly linked list have over a singly linked list?", optionA: "Uses less memory", optionB: "Faster random access", optionC: "Can traverse in both directions and delete a node given only that node", optionD: "Simpler to implement", correctAnswer: "C", explanation: "Doubly linked lists have prev pointers, enabling backward traversal and O(1) deletion when you have a reference to the node itself.", difficulty: "MEDIUM" }
            ],
            practice: { title: "Reverse Linked List", description: "Given the head of a singly linked list, reverse the list and return the reversed list's head.", difficulty: "EASY", topic: "Linked Lists", input: "head = [1,2,3,4,5]", output: "[5,4,3,2,1]", examples: "Input: [1,2] → Output: [2,1]", expectedBehavior: "Reverse all node pointers", constraints: "0 <= list length <= 5000", sourceType: "NATIVE", isLeetCode: false },
            assignment: null
          },
          {
            name: "Stacks & Queues",
            slug: "stacks-and-queues",
            reqPractice: true,
            reqAssignment: false,
            lesson: {
              title: "Stacks & Queues — LIFO and FIFO",
              introduction: "A stack follows Last-In-First-Out (LIFO): the most recently added element is removed first, like a stack of plates. A queue follows First-In-First-Out (FIFO): the earliest added element is removed first, like a line at a ticket counter.\n\nBoth support O(1) push/enqueue and O(1) pop/dequeue operations and are fundamental to algorithms like DFS (stack), BFS (queue), expression evaluation, and task scheduling.",
              simpleExplanation: "Stack = stack of plates (last plate placed is the first removed). Queue = line at a store (first person in line is served first).",
              whyItIsUsed: "Stacks are used for function call management (the call stack), undo operations, expression parsing, and DFS. Queues are used for BFS, task scheduling, message buffers, and printer queues.",
              realWorldAnalogy: "Stack: A Pringles can — you eat the top chip first. Queue: A drive-through — first car in is first served.",
              syntax: "// Java\nStack<Integer> stack = new Stack<>();\nQueue<Integer> queue = new LinkedList<>();\n\n# Python\nstack = []  # use append() and pop()\nfrom collections import deque\nqueue = deque()  # use append() and popleft()",
              explanation: "Stack operations: push(x) adds to top, pop() removes from top, peek() views top without removing. All O(1).\n\nQueue operations: enqueue(x) adds to rear, dequeue() removes from front. Using a linked list or deque, both are O(1).\n\nA monotonic stack maintains elements in increasing or decreasing order — useful for 'next greater element' problems. A priority queue (heap) dequeues by priority, not insertion order.\n\nStacks naturally handle nested structures (parentheses matching, HTML tags) because the innermost element must close first — exactly LIFO behavior.",
              examples: "Valid Parentheses: Push opening brackets onto stack. For each closing bracket, check if top of stack matches. If stack is empty at end, the string is valid.\n\nBFS with Queue: Start at root, enqueue root. While queue is not empty: dequeue node, process it, enqueue its children.",
              codeExamples: "# Python: Valid Parentheses\ndef is_valid(s):\n    stack = []\n    pairs = {')': '(', ']': '[', '}': '{'}\n    for c in s:\n        if c in '([{':\n            stack.append(c)\n        elif not stack or stack.pop() != pairs[c]:\n            return False\n    return len(stack) == 0\n\n# BFS using queue\nfrom collections import deque\ndef bfs(graph, start):\n    visited = {start}\n    queue = deque([start])\n    while queue:\n        node = queue.popleft()\n        for neighbor in graph[node]:\n            if neighbor not in visited:\n                visited.add(neighbor)\n                queue.append(neighbor)",
              output: "is_valid('()[]{}') → True\nis_valid('([)]') → False",
              stepByStep: "1. Identify whether the problem needs LIFO (stack) or FIFO (queue).\n2. For nested/matching problems → stack.\n3. For level-order/shortest-path problems → queue.\n4. Initialize the data structure.\n5. Process elements with push/pop or enqueue/dequeue.\n6. Check termination conditions.",
              keyConcepts: "- Stack: LIFO, O(1) push/pop\n- Queue: FIFO, O(1) enqueue/dequeue\n- Stack for DFS, expression parsing, undo\n- Queue for BFS, scheduling\n- Monotonic stack for 'next greater element'\n- Deque (double-ended queue) supports both",
              memoryTrick: "LIFO = Last In First Out (Stack of plates). FIFO = First In First Out (Fair queue).",
              commonMistakes: "1. Using a Python list as a queue (pop(0) is O(n)) — use collections.deque instead.\n2. Not checking if stack/queue is empty before pop/dequeue.\n3. Confusing when to use stack vs queue in graph traversal (DFS vs BFS).",
              interviewPoints: "Q: Implement a queue using two stacks. A: Push to stack1. For dequeue, if stack2 is empty, pop all from stack1 to stack2, then pop stack2.\nQ: What's the difference between a stack and a recursion call stack? A: The call stack is the system's internal stack tracking function calls and local variables.",
              summary: "- Stack: LIFO — plates, undo, DFS, parentheses\n- Queue: FIFO — lines, BFS, scheduling\n- Both: O(1) core operations\n- Use deque in Python for efficient queues\n- Monotonic stack for optimization problems",
              notes: "Practice: Valid Parentheses, Min Stack, Implement Queue using Stacks, Daily Temperatures.",
              resources: "[Visualgo Stack/Queue](https://visualgo.net/en/list)"
            },
            mcqs: [
              { question: "Which data structure uses LIFO (Last-In-First-Out) ordering?", optionA: "Queue", optionB: "Stack", optionC: "Linked List", optionD: "Hash Map", correctAnswer: "B", explanation: "A stack removes the most recently added element first — Last In, First Out.", difficulty: "EASY" },
              { question: "Which traversal algorithm uses a queue?", optionA: "Depth-First Search (DFS)", optionB: "Binary Search", optionC: "Breadth-First Search (BFS)", optionD: "Quicksort", correctAnswer: "C", explanation: "BFS explores nodes level by level, using a queue to process nodes in FIFO order.", difficulty: "MEDIUM" },
              { question: "Why should you avoid using list.pop(0) for a queue in Python?", optionA: "It throws an error", optionB: "pop(0) is O(n) because all elements must shift left", optionC: "It removes the wrong element", optionD: "Python lists don't support pop", correctAnswer: "B", explanation: "Removing the first element of a list requires shifting all remaining elements, making it O(n). Use collections.deque with popleft() for O(1).", difficulty: "HARD" }
            ],
            practice: { title: "Valid Parentheses", description: "Given a string containing only '(', ')', '{', '}', '[', ']', determine if the input string is valid. Brackets must close in correct order.", difficulty: "EASY", topic: "Stacks", input: "s = '()[]{}'", output: "true", examples: "Input: '([)]' → Output: false", expectedBehavior: "Return true if all brackets are properly matched and nested", constraints: "1 <= s.length <= 10000", sourceType: "NATIVE", isLeetCode: false },
            assignment: null
          },
          {
            name: "Trees & Binary Search Trees",
            slug: "trees-and-bst",
            reqPractice: true,
            reqAssignment: false,
            lesson: {
              title: "Trees & BST — Hierarchical Data",
              introduction: "A tree is a hierarchical data structure with a root node and child nodes forming a parent-child relationship. A Binary Search Tree (BST) is a binary tree where for every node, all values in the left subtree are smaller and all values in the right subtree are larger.\n\nTrees enable efficient searching, insertion, and hierarchical representation (file systems, DOM, organization charts).",
              simpleExplanation: "A tree is like a family tree — one ancestor (root) at the top with descendants branching out below. A BST adds a rule: everything smaller goes left, everything larger goes right, making searches fast.",
              whyItIsUsed: "BSTs provide O(log n) average search, insert, and delete — much faster than O(n) linear search. Trees represent hierarchical data naturally: file systems, HTML DOM, database indexes (B-trees).",
              realWorldAnalogy: "A BST is like a phone book organized alphabetically. To find 'Miller', you open the middle — too early? Go right half. Too late? Go left half. Each step eliminates half the remaining entries.",
              syntax: "class TreeNode {\n    int val;\n    TreeNode left, right;\n    TreeNode(int val) { this.val = val; }\n}",
              explanation: "Tree traversals:\n- Inorder (Left, Root, Right): Visits BST nodes in sorted order.\n- Preorder (Root, Left, Right): Used for copying/serializing trees.\n- Postorder (Left, Right, Root): Used for deletion/evaluation.\n- Level-order (BFS): Visit nodes level by level using a queue.\n\nBST operations:\n- Search: Compare with root, go left if smaller, right if larger → O(h) where h = height.\n- Insert: Search for the position, add new node as leaf → O(h).\n- Delete: Three cases — leaf (remove), one child (replace), two children (replace with inorder successor).\n\nA balanced BST (like AVL or Red-Black tree) guarantees h = O(log n). An unbalanced BST can degrade to O(n) — essentially a linked list.",
              examples: "Inorder traversal of BST [4,2,6,1,3,5,7] → [1,2,3,4,5,6,7] (sorted!)\n\nSearching for 5 in BST rooted at 4: 4→right→6→left→5. Found in 3 steps instead of scanning all 7 nodes.",
              codeExamples: "# Python: Inorder traversal\ndef inorder(root):\n    if not root: return []\n    return inorder(root.left) + [root.val] + inorder(root.right)\n\n# BST Search\ndef search(root, target):\n    if not root: return None\n    if target == root.val: return root\n    if target < root.val: return search(root.left, target)\n    return search(root.right, target)",
              output: "inorder([4,2,6,1,3,5,7]) → [1,2,3,4,5,6,7]",
              stepByStep: "1. Understand the tree structure (binary? BST? balanced?).\n2. Choose traversal: inorder for sorted output, BFS for level-order.\n3. For BST problems, exploit the ordering property.\n4. Use recursion for tree problems — trees are naturally recursive.\n5. Base case: null node → return.",
              keyConcepts: "- Root, parent, child, leaf, height, depth\n- BST property: left < root < right\n- Inorder traversal gives sorted output\n- O(log n) operations on balanced BST\n- Three deletion cases\n- Balanced vs unbalanced trees",
              memoryTrick: "Inorder = 'In sorted order' for BSTs. Pre = root first (prefix). Post = root last (postfix).",
              commonMistakes: "1. Forgetting the base case (null node) in recursive traversal.\n2. Assuming BSTs are always balanced — they can degrade to O(n).\n3. In deletion with two children, replacing with inorder predecessor instead of successor (both work but be consistent).",
              interviewPoints: "Q: What's the worst-case time for BST search? A: O(n) if the tree is completely unbalanced (a linked list).\nQ: How do you validate a BST? A: Inorder traversal must produce a strictly increasing sequence, or use min/max bounds recursively.",
              summary: "- Trees: hierarchical, nodes with children\n- BST: left < root < right\n- Inorder gives sorted output\n- O(log n) average for search/insert/delete\n- Can degrade to O(n) if unbalanced\n- AVL/Red-Black trees guarantee balance",
              notes: "Practice: Validate BST, Maximum Depth, Level Order Traversal, Lowest Common Ancestor.",
              resources: "[Visualgo BST](https://visualgo.net/en/bst)"
            },
            mcqs: [
              { question: "What does an inorder traversal of a BST produce?", optionA: "Random order", optionB: "Reverse sorted order", optionC: "Sorted ascending order", optionD: "Level-by-level order", correctAnswer: "C", explanation: "Inorder visits left→root→right. In a BST, left < root < right, so the result is sorted ascending.", difficulty: "EASY" },
              { question: "What is the time complexity of searching in a balanced BST with n nodes?", optionA: "O(n)", optionB: "O(log n)", optionC: "O(1)", optionD: "O(n log n)", correctAnswer: "B", explanation: "In a balanced BST, the height is O(log n), and search follows a root-to-leaf path.", difficulty: "MEDIUM" },
              { question: "When deleting a BST node with two children, what replaces it?", optionA: "The parent node", optionB: "The left child", optionC: "The inorder successor (smallest in right subtree)", optionD: "A null value", correctAnswer: "C", explanation: "The inorder successor is the smallest value larger than the deleted node, preserving the BST property.", difficulty: "HARD" }
            ],
            practice: { title: "Maximum Depth of Binary Tree", description: "Given the root of a binary tree, return its maximum depth. Maximum depth is the number of nodes along the longest path from root to a leaf.", difficulty: "EASY", topic: "Trees", input: "root = [3,9,20,null,null,15,7]", output: "3", examples: "Input: [1,null,2] → Output: 2", expectedBehavior: "Return the maximum depth as an integer", constraints: "0 <= number of nodes <= 10000", sourceType: "NATIVE", isLeetCode: false },
            assignment: null
          }
        ]
      },
      {
        name: "Stage 2: Object-Oriented Programming",
        concepts: [
          {
            name: "Classes, Objects & Encapsulation",
            slug: "classes-objects-encapsulation",
            reqPractice: false,
            reqAssignment: false,
            lesson: {
              title: "Classes, Objects & Encapsulation",
              introduction: "Object-Oriented Programming (OOP) organizes code into objects — instances of classes. A class is a blueprint defining properties (fields) and behaviors (methods). Encapsulation bundles data and the methods that operate on it together, hiding internal state behind a public interface.\n\nOOP is the dominant paradigm in enterprise software development: Java, C#, Python, and C++ all support it natively.",
              simpleExplanation: "A class is like a cookie cutter — it defines the shape. An object is the actual cookie made from that cutter. Encapsulation means the cookie's recipe (internal data) is hidden; you only interact with the cookie through its public interface (eating it).",
              whyItIsUsed: "Encapsulation prevents external code from directly modifying an object's internal state, reducing bugs. It allows changing internal implementation without breaking external code that depends on the public interface.",
              realWorldAnalogy: "A car encapsulates its engine. You interact through the steering wheel, pedals, and dashboard (public interface). You don't directly manipulate the pistons (private internals).",
              syntax: "// Java\npublic class BankAccount {\n    private double balance; // encapsulated\n    \n    public double getBalance() { return balance; }\n    public void deposit(double amount) {\n        if (amount > 0) balance += amount;\n    }\n}",
              explanation: "Access modifiers control visibility:\n- private: Only accessible within the class.\n- protected: Accessible within the class and subclasses.\n- public: Accessible from anywhere.\n\nGetters and setters provide controlled access to private fields. This lets you add validation (e.g., deposit amount must be positive) without changing the external API.\n\nConstructors initialize objects when created. In Java, the constructor has the same name as the class. In Python, it's __init__.",
              examples: "Without encapsulation: account.balance = -1000 (invalid state!)\nWith encapsulation: account.deposit(-1000) → rejected by validation logic inside the method.",
              codeExamples: "# Python\nclass BankAccount:\n    def __init__(self, owner):\n        self._balance = 0  # convention: _ = private\n        self.owner = owner\n    \n    @property\n    def balance(self):\n        return self._balance\n    \n    def deposit(self, amount):\n        if amount > 0:\n            self._balance += amount",
              output: "acc = BankAccount('Alice')\nacc.deposit(100)\nacc.balance → 100",
              stepByStep: "1. Identify the real-world entity to model.\n2. Define its properties (fields) and behaviors (methods).\n3. Make fields private, expose via getters/setters.\n4. Add validation in setters.\n5. Create instances (objects) using the constructor.",
              keyConcepts: "- Class = blueprint, Object = instance\n- Encapsulation = hiding internal state\n- Access modifiers: private, protected, public\n- Getters/setters for controlled access\n- Constructors initialize objects",
              memoryTrick: "Encapsulation = 'Encapsule' — putting data in a capsule with a controlled opening.",
              commonMistakes: "1. Making all fields public — defeats the purpose of encapsulation.\n2. Creating getters/setters for every field without thought — only expose what's needed.\n3. Not validating input in setters.",
              interviewPoints: "Q: Why use private fields with getters instead of public fields? A: It lets you add validation, logging, or change internal representation without breaking the public API.\nQ: What is the difference between a class and an object? A: A class is the template; an object is a specific instance with its own state.",
              summary: "- OOP organizes code into classes and objects\n- Encapsulation hides internal state\n- Access modifiers control visibility\n- Getters/setters provide controlled access\n- Constructors initialize new objects",
              notes: "In Python, encapsulation is by convention (_ prefix) not enforcement. Java enforces it with access modifiers.",
              resources: "[Oracle OOP Tutorial](https://docs.oracle.com/javase/tutorial/java/concepts/)"
            },
            mcqs: [
              { question: "What does encapsulation achieve?", optionA: "Code runs faster", optionB: "Internal state is hidden and protected from direct external access", optionC: "Objects can inherit from multiple classes", optionD: "Memory usage is reduced", correctAnswer: "B", explanation: "Encapsulation bundles data with methods and restricts direct access to the data, protecting object integrity.", difficulty: "EASY" },
              { question: "Which access modifier makes a field accessible only within its own class?", optionA: "public", optionB: "protected", optionC: "private", optionD: "default", correctAnswer: "C", explanation: "The 'private' modifier restricts access to the declaring class only.", difficulty: "EASY" },
              { question: "Why should you use a setter method instead of directly setting a public field?", optionA: "Setters are faster", optionB: "Setters allow validation logic before changing the value", optionC: "Public fields cannot store data", optionD: "Setters use less memory", correctAnswer: "B", explanation: "Setters can validate input (e.g., reject negative balance), enforce business rules, and trigger side effects like logging.", difficulty: "MEDIUM" }
            ],
            practice: null,
            assignment: null
          },
          {
            name: "Inheritance & Polymorphism",
            slug: "inheritance-and-polymorphism",
            reqPractice: false,
            reqAssignment: false,
            lesson: {
              title: "Inheritance & Polymorphism",
              introduction: "Inheritance allows a class (child/subclass) to inherit fields and methods from another class (parent/superclass), promoting code reuse. Polymorphism means 'many forms' — a parent reference can point to different child objects, and the correct method runs based on the actual object type at runtime.",
              simpleExplanation: "Inheritance: A 'Dog' class inherits from 'Animal' — it automatically gets eat() and sleep() without rewriting them. Polymorphism: If you tell any 'Animal' to speak(), dogs bark and cats meow — same method name, different behavior.",
              whyItIsUsed: "Inheritance eliminates duplicating code across similar classes. Polymorphism lets you write flexible code that works with any subclass without knowing the specific type, enabling plug-and-play architectures.",
              realWorldAnalogy: "Inheritance: All vehicles (car, truck, motorcycle) inherit the ability to start/stop from a base Vehicle. Polymorphism: 'accelerate()' behaves differently for each — a sports car accelerates faster than a truck, but both respond to the same command.",
              syntax: "// Java\nclass Animal {\n    void speak() { System.out.println(\"...\"); }\n}\nclass Dog extends Animal {\n    @Override\n    void speak() { System.out.println(\"Woof!\"); }\n}",
              explanation: "Method overriding: A subclass provides its own implementation of a parent method. The @Override annotation (Java) ensures you're actually overriding, not accidentally creating a new method.\n\nAbstract classes: Cannot be instantiated. Define abstract methods that subclasses must implement. Use when you want to share code but force specific implementations.\n\nInterfaces: Define a contract (method signatures without implementation). A class can implement multiple interfaces but extend only one class (in Java). This solves the 'diamond problem' of multiple inheritance.\n\nRuntime polymorphism: When you call animal.speak(), Java checks the actual object type at runtime and calls the correct version.",
              examples: "Shape hierarchy: abstract class Shape has abstract method area(). Circle overrides area() as π*r², Rectangle overrides as width*height. Code using Shape references works with any shape.",
              codeExamples: "# Python\nclass Shape:\n    def area(self):\n        raise NotImplementedError\n\nclass Circle(Shape):\n    def __init__(self, r):\n        self.r = r\n    def area(self):\n        return 3.14159 * self.r ** 2\n\nclass Rectangle(Shape):\n    def __init__(self, w, h):\n        self.w, self.h = w, h\n    def area(self):\n        return self.w * self.h\n\n# Polymorphism in action\nfor s in [Circle(5), Rectangle(4, 6)]:\n    print(s.area())",
              output: "78.53975\n24",
              stepByStep: "1. Identify common behavior → put in parent class.\n2. Identify specialized behavior → override in subclasses.\n3. Use abstract classes when parent shouldn't be instantiated.\n4. Use interfaces for contracts across unrelated classes.\n5. Program to interfaces, not implementations.",
              keyConcepts: "- Inheritance: extends/inherits parent class\n- Override: subclass replaces parent method\n- Abstract class: can't instantiate, forces subclass implementation\n- Interface: contract with method signatures\n- Polymorphism: same reference, different behavior at runtime",
              memoryTrick: "IS-A relationship = inheritance (Dog IS-A Animal). HAS-A = composition (Car HAS-A Engine).",
              commonMistakes: "1. Overusing inheritance — prefer composition when there's no true IS-A relationship.\n2. Forgetting @Override and accidentally creating a new method.\n3. Deep inheritance hierarchies that become hard to understand.",
              interviewPoints: "Q: Difference between abstract class and interface? A: Abstract class can have implementation and state; interface defines only method contracts (pre-Java 8).\nQ: What is runtime polymorphism? A: The JVM determines which method to call based on the actual object type, not the reference type.",
              summary: "- Inheritance: code reuse via parent-child\n- Override: subclass provides specific implementation\n- Abstract classes: shared code + enforced contracts\n- Interfaces: pure contracts, multiple implementation\n- Polymorphism: one interface, many forms",
              notes: "In modern design, composition is often preferred over inheritance (Gang of Four principle).",
              resources: "[Head First OOP](https://www.oreilly.com/library/view/head-first-object-oriented/0596008678/)"
            },
            mcqs: [
              { question: "What is method overriding?", optionA: "Defining two methods with the same name but different parameters in the same class", optionB: "A subclass provides its own implementation of a method defined in the parent class", optionC: "Making a method private", optionD: "Calling a parent method from a child class", correctAnswer: "B", explanation: "Overriding replaces the parent's implementation with the subclass's version. Overloading (option A) is a different concept.", difficulty: "EASY" },
              { question: "Can a Java class extend multiple classes?", optionA: "Yes, unlimited", optionB: "Yes, up to 2", optionC: "No, single inheritance only (but can implement multiple interfaces)", optionD: "Only if they are abstract", correctAnswer: "C", explanation: "Java supports single class inheritance to avoid the diamond problem. Multiple interfaces can be implemented.", difficulty: "MEDIUM" },
              { question: "What is the benefit of programming to an interface rather than an implementation?", optionA: "Faster execution", optionB: "You can swap implementations without changing the calling code", optionC: "Interfaces use less memory", optionD: "Interfaces prevent bugs", correctAnswer: "B", explanation: "When code depends on an interface (List) rather than a specific class (ArrayList), you can substitute LinkedList without changing calling code.", difficulty: "HARD" }
            ],
            practice: null,
            assignment: null
          },
          {
            name: "Design Patterns",
            slug: "design-patterns",
            reqPractice: false,
            reqAssignment: false,
            lesson: {
              title: "Design Patterns — Reusable Solutions",
              introduction: "Design patterns are proven, reusable solutions to common software design problems. They were cataloged by the Gang of Four (GoF) in 1994 and remain relevant today. Patterns are categorized as Creational (object creation), Structural (object composition), and Behavioral (object interaction).",
              simpleExplanation: "Design patterns are like recipes. You don't reinvent how to make bread every time — you follow a proven recipe. Similarly, when you encounter a common coding problem (like needing only one database connection), you use a proven pattern (Singleton).",
              whyItIsUsed: "Patterns provide a shared vocabulary for developers ('Let's use an Observer here'), reduce design errors, and promote loose coupling and high cohesion in code architecture.",
              realWorldAnalogy: "Factory pattern: A car factory takes an order ('sedan' or 'SUV') and produces the right car — you don't need to know the assembly details. Observer pattern: A YouTube channel notifies all subscribers when a new video is posted.",
              syntax: "",
              explanation: "Singleton: Ensures only one instance of a class exists. Used for database connections, configuration, logging. Implemented with a private constructor and a static getInstance() method.\n\nFactory: Creates objects without specifying the exact class. A ShapeFactory.create('circle') returns a Circle object — the client doesn't know or care about the concrete class.\n\nObserver: Defines a one-to-many dependency. When a subject changes state, all registered observers are notified automatically. Used in event systems, UI frameworks (React state updates), and pub-sub messaging.",
              examples: "Singleton: Database.getInstance() always returns the same connection pool object.\nFactory: PaymentProcessorFactory.create('stripe') returns a StripeProcessor.\nObserver: Stock price changes → all registered portfolio displays update automatically.",
              codeExamples: "# Python Singleton\nclass Database:\n    _instance = None\n    def __new__(cls):\n        if cls._instance is None:\n            cls._instance = super().__new__(cls)\n        return cls._instance\n\n# Factory\nclass ShapeFactory:\n    @staticmethod\n    def create(shape_type):\n        if shape_type == 'circle': return Circle()\n        if shape_type == 'rectangle': return Rectangle()\n        raise ValueError(f'Unknown: {shape_type}')",
              output: "db1 = Database()\ndb2 = Database()\ndb1 is db2 → True (same instance)",
              stepByStep: "1. Identify the recurring design problem.\n2. Match it to a known pattern.\n3. Adapt the pattern to your specific context.\n4. Don't force patterns where they're not needed.",
              keyConcepts: "- Singleton: one instance globally\n- Factory: object creation without specifying concrete class\n- Observer: notify dependents of state changes\n- Creational / Structural / Behavioral categories\n- GoF catalog: 23 classic patterns",
              memoryTrick: "S-F-O: Singleton (one), Factory (creates), Observer (watches). The three most common interview patterns.",
              commonMistakes: "1. Over-engineering with patterns — not every problem needs a pattern.\n2. Singleton making testing difficult (hard to mock global state).\n3. Not understanding when Factory adds value vs simple constructors.",
              interviewPoints: "Q: When would you use Singleton? A: When exactly one instance should exist (DB connection pool, logger, config).\nQ: What's the Observer pattern? A: A subject maintains a list of observers and notifies them of state changes — like an event bus.",
              summary: "- Design patterns: proven solutions to recurring problems\n- Singleton: one global instance\n- Factory: encapsulate object creation\n- Observer: event-based notification\n- Use when they simplify, not when they complicate",
              notes: "Start with Singleton, Factory, and Observer — they cover 80% of interview questions on patterns.",
              resources: "[Refactoring Guru Patterns](https://refactoring.guru/design-patterns)"
            },
            mcqs: [
              { question: "What does the Singleton pattern ensure?", optionA: "A class can have multiple constructors", optionB: "Only one instance of a class exists throughout the application", optionC: "Objects are created lazily", optionD: "A class cannot be inherited", correctAnswer: "B", explanation: "Singleton restricts instantiation to a single object, typically accessed via a static method.", difficulty: "EASY" },
              { question: "Which pattern would you use to decouple object creation from usage?", optionA: "Singleton", optionB: "Observer", optionC: "Factory", optionD: "Adapter", correctAnswer: "C", explanation: "The Factory pattern encapsulates object creation logic, so the caller doesn't need to know the concrete class being instantiated.", difficulty: "MEDIUM" },
              { question: "In the Observer pattern, what happens when the subject's state changes?", optionA: "Nothing — observers must poll for changes", optionB: "All registered observers are automatically notified", optionC: "Only the first observer is notified", optionD: "The subject is destroyed", correctAnswer: "B", explanation: "The subject maintains a list of observers and calls their update methods when its state changes.", difficulty: "MEDIUM" }
            ],
            practice: null,
            assignment: null
          }
        ]
      },
      {
        name: "Stage 3: System Design Fundamentals",
        concepts: [
          {
            name: "Scalability & Load Balancing",
            slug: "scalability-load-balancing",
            reqPractice: false,
            reqAssignment: false,
            lesson: {
              title: "Scalability & Load Balancing",
              introduction: "Scalability is a system's ability to handle increased load by adding resources. Vertical scaling (scale up) means adding more power to a single machine. Horizontal scaling (scale out) means adding more machines. Load balancers distribute incoming traffic across multiple servers to prevent any single server from becoming a bottleneck.",
              simpleExplanation: "Vertical scaling: buying a bigger truck to carry more cargo. Horizontal scaling: adding more trucks. A load balancer is the traffic controller directing cargo to whichever truck has space.",
              whyItIsUsed: "Single servers have hardware limits. As traffic grows, horizontal scaling with load balancers lets you serve millions of users by distributing work across many servers.",
              realWorldAnalogy: "A supermarket with one cashier gets long lines. Adding more cashiers (horizontal scaling) with a sign directing customers to the shortest line (load balancer) solves the bottleneck.",
              syntax: "",
              explanation: "Load balancing algorithms:\n- Round Robin: Distribute requests sequentially across servers.\n- Least Connections: Send to the server with fewest active connections.\n- IP Hash: Same client IP always goes to the same server (session affinity).\n\nStateless vs Stateful: Stateless servers don't store session data locally, making them easy to scale horizontally — any server can handle any request. Stateful servers store session data, requiring sticky sessions or external session stores (Redis).\n\nCommon load balancers: Nginx, HAProxy, AWS ALB/NLB, Cloudflare.",
              examples: "Netflix uses thousands of servers behind load balancers. When a server fails, the load balancer stops sending traffic to it (health checks) and routes to healthy servers.",
              codeExamples: "# Nginx load balancer config\nupstream backend {\n    server 10.0.0.1:8080;\n    server 10.0.0.2:8080;\n    server 10.0.0.3:8080;\n}\nserver {\n    location / {\n        proxy_pass http://backend;\n    }\n}",
              output: "",
              stepByStep: "1. Identify the bottleneck (CPU, memory, I/O, network).\n2. Try vertical scaling first if simple.\n3. For sustained growth, design for horizontal scaling.\n4. Make servers stateless.\n5. Add a load balancer in front.\n6. Implement health checks.",
              keyConcepts: "- Vertical scaling: bigger machine\n- Horizontal scaling: more machines\n- Load balancer: distributes traffic\n- Round Robin, Least Connections, IP Hash\n- Stateless services scale better\n- Health checks detect failed servers",
              memoryTrick: "Vertical = 'V' for 'Volume up' (more power). Horizontal = 'H' for 'Herd' (more machines).",
              commonMistakes: "1. Scaling vertically forever — eventually hits hardware limits.\n2. Storing session state on individual servers, preventing horizontal scaling.\n3. Not implementing health checks, causing traffic to go to dead servers.",
              interviewPoints: "Q: When would you choose vertical vs horizontal scaling? A: Vertical for quick fixes and simple apps. Horizontal for long-term growth, fault tolerance, and high availability.\nQ: What's the CAP theorem? A: A distributed system can guarantee only 2 of 3: Consistency, Availability, Partition Tolerance.",
              summary: "- Vertical: scale up (bigger machine)\n- Horizontal: scale out (more machines)\n- Load balancer: distributes requests\n- Stateless services are easier to scale\n- Health checks prevent routing to failed servers",
              notes: "System design interviews often start with 'How would you scale this?' — always start by identifying the bottleneck.",
              resources: "[System Design Primer](https://github.com/donnemartin/system-design-primer)"
            },
            mcqs: [
              { question: "What is horizontal scaling?", optionA: "Adding more RAM to a single server", optionB: "Adding more servers to distribute the load", optionC: "Upgrading the CPU", optionD: "Compressing data", correctAnswer: "B", explanation: "Horizontal scaling adds more machines. Vertical scaling (options A, C) adds more resources to a single machine.", difficulty: "EASY" },
              { question: "Which load balancing algorithm sends each request to the server with the fewest active connections?", optionA: "Round Robin", optionB: "Random", optionC: "Least Connections", optionD: "IP Hash", correctAnswer: "C", explanation: "Least Connections dynamically routes to the server currently handling the fewest requests.", difficulty: "MEDIUM" },
              { question: "Why do stateless servers scale better than stateful ones?", optionA: "They use less memory", optionB: "Any server can handle any request since no session data is stored locally", optionC: "They are faster", optionD: "They don't need a database", correctAnswer: "B", explanation: "Without local state, requests can be routed to any server, making horizontal scaling straightforward.", difficulty: "HARD" }
            ],
            practice: null,
            assignment: null
          },
          {
            name: "Caching Strategies",
            slug: "caching-strategies",
            reqPractice: false,
            reqAssignment: false,
            lesson: {
              title: "Caching Strategies",
              introduction: "Caching stores frequently accessed data in a fast-access layer (memory) to reduce the load on slower backends (database, API). A well-implemented cache can reduce response times from hundreds of milliseconds to under 1ms and dramatically decrease database load.",
              simpleExplanation: "Caching is like keeping your most-used phone numbers on speed dial instead of looking them up in a phone book every time.",
              whyItIsUsed: "Databases and APIs are slow compared to in-memory lookups. Caching reduces latency, decreases database load, and improves user experience. Redis can handle 100,000+ operations per second vs 1,000 for a typical database query.",
              realWorldAnalogy: "A library's 'frequently checked out' shelf near the entrance. Instead of searching the entire library for popular books, they're right at the front.",
              syntax: "# Redis CLI\nSET user:123 '{\"name\":\"Alice\"}' EX 3600  # TTL 1 hour\nGET user:123",
              explanation: "Cache eviction policies:\n- LRU (Least Recently Used): Evicts the item not accessed for the longest time.\n- LFU (Least Frequently Used): Evicts the item accessed the fewest times.\n- TTL (Time To Live): Items expire after a set duration.\n\nCaching patterns:\n- Cache-aside (Lazy): App checks cache first. On miss, query DB, store in cache, return.\n- Write-through: Write to cache and DB simultaneously. Always consistent but slower writes.\n- Write-behind: Write to cache first, asynchronously sync to DB. Fast writes but risk data loss.\n\nCDN (Content Delivery Network): Caches static assets (images, JS, CSS) at edge servers worldwide, reducing latency for geographically distributed users.",
              examples: "Twitter caches tweet timelines. When you open your feed, it's served from cache (fast), not assembled from the database in real-time.",
              codeExamples: "# Python: Cache-aside pattern with Redis\nimport redis\nr = redis.Redis()\n\ndef get_user(user_id):\n    cached = r.get(f'user:{user_id}')\n    if cached:\n        return json.loads(cached)  # Cache hit\n    user = db.query(f'SELECT * FROM users WHERE id={user_id}')\n    r.setex(f'user:{user_id}', 3600, json.dumps(user))  # Cache for 1hr\n    return user",
              output: "First call: cache miss → DB query → store in cache → return (slow)\nSecond call: cache hit → return from Redis (fast, <1ms)",
              stepByStep: "1. Identify hot data (frequently read, rarely changed).\n2. Choose caching layer (Redis, Memcached, CDN).\n3. Choose pattern (cache-aside is most common).\n4. Set appropriate TTL.\n5. Handle cache invalidation on data updates.",
              keyConcepts: "- Cache hit vs cache miss\n- LRU, LFU eviction policies\n- TTL for automatic expiration\n- Cache-aside, write-through, write-behind\n- CDN for static assets\n- Cache invalidation is the hardest problem",
              memoryTrick: "'There are only two hard things in computer science: cache invalidation and naming things.' — Phil Karlton",
              commonMistakes: "1. Caching everything — only cache hot, frequently read data.\n2. Setting TTL too long — stale data served to users.\n3. Not handling cache invalidation on updates — users see old data.\n4. Cache stampede: many requests miss cache simultaneously and overload the DB.",
              interviewPoints: "Q: What is cache invalidation? A: Removing or updating cached data when the source data changes.\nQ: How do you handle a cache stampede? A: Use locking — only one request queries the DB, others wait for the cache to be populated.",
              summary: "- Cache: fast in-memory data store\n- LRU/LFU/TTL: eviction strategies\n- Cache-aside: most common pattern\n- CDN: edge caching for static content\n- Invalidation is the hardest part",
              notes: "Redis is the most popular caching solution. Start with cache-aside + TTL for most applications.",
              resources: "[Redis Documentation](https://redis.io/docs/)"
            },
            mcqs: [
              { question: "What does LRU stand for in cache eviction?", optionA: "Last Recently Updated", optionB: "Least Recently Used", optionC: "Longest Running Utility", optionD: "Latest Read Unit", correctAnswer: "B", explanation: "LRU evicts the item that hasn't been accessed for the longest time.", difficulty: "EASY" },
              { question: "In the cache-aside pattern, what happens on a cache miss?", optionA: "The request fails", optionB: "The app queries the database, stores the result in cache, and returns it", optionC: "The cache auto-populates from the DB", optionD: "The user is redirected", correctAnswer: "B", explanation: "Cache-aside is lazy: the application is responsible for loading data into the cache on a miss.", difficulty: "MEDIUM" },
              { question: "What is a cache stampede?", optionA: "When the cache is full", optionB: "When many requests miss the cache simultaneously and all hit the database", optionC: "When cache keys collide", optionD: "When the cache server crashes", correctAnswer: "B", explanation: "A stampede occurs when a popular cache entry expires, causing all concurrent requests to query the database at once.", difficulty: "HARD" }
            ],
            practice: null,
            assignment: null
          },
          {
            name: "API Design & Rate Limiting",
            slug: "api-design-rate-limiting",
            reqPractice: false,
            reqAssignment: false,
            lesson: {
              title: "REST API Design & Rate Limiting",
              introduction: "An API (Application Programming Interface) defines how software components communicate. REST (Representational State Transfer) is the most common API style for web services, using HTTP methods (GET, POST, PUT, DELETE) on resource URLs. Rate limiting protects APIs from abuse by capping the number of requests a client can make in a time window.",
              simpleExplanation: "A REST API is like a restaurant menu. The menu (API documentation) lists what you can order (endpoints). You tell the waiter (HTTP request) what you want, and the kitchen (server) prepares it. Rate limiting means 'maximum 10 orders per hour per customer'.",
              whyItIsUsed: "APIs enable microservices to communicate, mobile apps to fetch data, and third-party integrations. Rate limiting prevents DDoS attacks, ensures fair usage, and protects server resources.",
              realWorldAnalogy: "Rate limiting is like a highway toll booth that only lets 100 cars through per minute. Once the limit is reached, additional cars must wait — preventing highway gridlock.",
              syntax: "GET    /api/users       → List users\nGET    /api/users/123   → Get user 123\nPOST   /api/users       → Create user\nPUT    /api/users/123   → Update user 123\nDELETE /api/users/123   → Delete user 123",
              explanation: "REST design principles:\n- Use nouns for URLs (/users, not /getUsers).\n- Use HTTP methods for actions (GET=read, POST=create, PUT=update, DELETE=remove).\n- Return appropriate status codes: 200 OK, 201 Created, 400 Bad Request, 404 Not Found, 429 Too Many Requests, 500 Server Error.\n- Use pagination for large collections: /users?page=2&limit=20.\n- Version your API: /api/v1/users.\n\nRate limiting algorithms:\n- Token Bucket: Tokens are added at a fixed rate. Each request consumes a token. Requests are rejected when the bucket is empty.\n- Fixed Window: Count requests per time window (e.g., 100 per minute). Reset at window boundaries.\n- Sliding Window: Combination approach that smooths out burst traffic at window edges.",
              examples: "GitHub API: 5,000 requests per hour for authenticated users, 60 for unauthenticated. Response header: X-RateLimit-Remaining: 4,999.",
              codeExamples: "// Express.js rate limiter\nconst rateLimit = require('express-rate-limit');\nconst limiter = rateLimit({\n    windowMs: 15 * 60 * 1000, // 15 minutes\n    max: 100, // 100 requests per window\n    message: 'Too many requests'\n});\napp.use('/api/', limiter);",
              output: "Normal request: 200 OK, X-RateLimit-Remaining: 99\nExceeded limit: 429 Too Many Requests",
              stepByStep: "1. Design resource URLs using nouns.\n2. Map CRUD operations to HTTP methods.\n3. Define clear request/response formats (JSON).\n4. Use proper status codes.\n5. Add pagination for lists.\n6. Implement rate limiting.\n7. Version your API.",
              keyConcepts: "- REST: resource-based URLs + HTTP methods\n- Status codes: 2xx success, 4xx client error, 5xx server error\n- Pagination, filtering, sorting\n- API versioning\n- Token bucket rate limiting\n- 429 Too Many Requests status code",
              memoryTrick: "CRUD maps to HTTP: Create=POST, Read=GET, Update=PUT, Delete=DELETE.",
              commonMistakes: "1. Using verbs in URLs (/getUsers) instead of nouns (/users).\n2. Returning 200 OK for errors — use proper status codes.\n3. Not paginating large collections — kills server performance.\n4. Exposing internal IDs or database structure in API responses.",
              interviewPoints: "Q: What's the difference between PUT and PATCH? A: PUT replaces the entire resource. PATCH updates specific fields.\nQ: How does token bucket rate limiting work? A: Tokens are added at a steady rate. Each request costs a token. When empty, requests are rejected until tokens refill.",
              summary: "- REST: nouns for URLs, HTTP methods for actions\n- Proper status codes are essential\n- Paginate large collections\n- Version your API\n- Rate limit with token bucket or sliding window\n- Return 429 when limit exceeded",
              notes: "Use tools like Swagger/OpenAPI to document your APIs. Postman for testing.",
              resources: "[REST API Best Practices](https://restfulapi.net/)\n[HTTP Status Codes](https://httpstatuses.com/)"
            },
            mcqs: [
              { question: "Which HTTP method should be used to create a new resource?", optionA: "GET", optionB: "POST", optionC: "PUT", optionD: "DELETE", correctAnswer: "B", explanation: "POST is used to create new resources. GET reads, PUT updates, DELETE removes.", difficulty: "EASY" },
              { question: "What HTTP status code indicates 'Too Many Requests' (rate limit exceeded)?", optionA: "400", optionB: "403", optionC: "429", optionD: "503", correctAnswer: "C", explanation: "429 Too Many Requests is the standard response when a rate limit is exceeded.", difficulty: "MEDIUM" },
              { question: "Why should REST API URLs use nouns instead of verbs?", optionA: "Nouns are shorter", optionB: "The HTTP method already provides the verb (action), so the URL identifies the resource", optionC: "Verbs cause errors", optionD: "Nouns are required by HTTP specification", correctAnswer: "B", explanation: "GET /users already means 'read users'. Using GET /getUsers is redundant — the verb is in the HTTP method.", difficulty: "MEDIUM" }
            ],
            practice: null,
            assignment: null
          }
        ]
      }
    ],
    project: {
      title: "LeetCode-Style Problem Tracker",
      problemStatement: "Build a web application where users can browse coding problems, write solutions, and track their progress across different DSA topics.",
      objectives: "Apply DSA knowledge, build a full-stack app, implement data models for problems and solutions.",
      requirements: "User authentication, problem listing with difficulty filters, solution submission, progress tracking dashboard.",
      technologies: "React/Next.js, Node.js, PostgreSQL or SQLite, JWT auth",
      tasks: "1. Design database schema for problems, users, and submissions.\n2. Build REST API for CRUD operations.\n3. Create frontend with problem list, problem detail, and code editor.\n4. Implement user progress tracking.\n5. Add filtering by topic and difficulty.",
      expectedOutput: "A working web app with at least 20 sample problems, user login, solution tracking, and a progress dashboard.",
      submissionRequirements: "GitHub repository link with README, deployed link optional."
    },
    assessment: {
      title: "Software Engineering Assessment",
      description: "Test your knowledge of DSA, OOP, and System Design fundamentals.",
      passingPercentage: 70,
      questions: [
        { question: "What is the time complexity of binary search?", optionA: "O(n)", optionB: "O(log n)", optionC: "O(n²)", optionD: "O(1)", correctAnswer: "B", explanation: "Binary search halves the search space each step, giving O(log n)." },
        { question: "Which OOP principle hides internal state behind a public interface?", optionA: "Inheritance", optionB: "Polymorphism", optionC: "Encapsulation", optionD: "Abstraction", correctAnswer: "C", explanation: "Encapsulation bundles data with methods and restricts direct access to internal state." },
        { question: "What data structure does BFS use?", optionA: "Stack", optionB: "Queue", optionC: "Heap", optionD: "Array", correctAnswer: "B", explanation: "BFS explores nodes level by level using FIFO (queue) ordering." },
        { question: "In a BST, where are values smaller than the root stored?", optionA: "Right subtree", optionB: "Left subtree", optionC: "Parent node", optionD: "Leaf nodes only", correctAnswer: "B", explanation: "BST property: left subtree contains values less than root, right subtree contains values greater." },
        { question: "What does the Factory design pattern do?", optionA: "Ensures only one instance exists", optionB: "Encapsulates object creation logic", optionC: "Notifies observers of changes", optionD: "Adapts one interface to another", correctAnswer: "B", explanation: "Factory encapsulates the creation of objects, letting the client use a common interface without knowing concrete classes." },
        { question: "What is horizontal scaling?", optionA: "Adding more CPU/RAM to one server", optionB: "Adding more servers behind a load balancer", optionC: "Optimizing database queries", optionD: "Compressing data", correctAnswer: "B", explanation: "Horizontal scaling distributes load across multiple servers for better capacity and fault tolerance." }
      ]
    }
  },
  {
    name: "Full Stack Developer",
    slug: "full-stack-developer",
    category: "Software Development",
    description: "Build complete web applications — from HTML/CSS/JavaScript frontends to Node.js/Express backends with SQL databases and cloud deployment.",
    difficulty: "MEDIUM",
    estimatedTime: "5 Months",
    skills: "HTML, CSS, JavaScript, Node.js, Express, SQL, Git, Docker",
    stages: [
      {
        name: "Stage 1: Frontend Fundamentals",
        concepts: [
          {
            name: "HTML5 Semantic Elements",
            slug: "html5-semantic-elements",
            reqPractice: true,
            reqAssignment: false,
            lesson: {
              title: "HTML5 Semantic Elements",
              introduction: "Semantic HTML uses tags that describe their meaning — <header>, <nav>, <main>, <article>, <section>, <aside>, <footer> — instead of generic <div> tags everywhere. This improves accessibility for screen readers, helps search engines understand page structure (SEO), and makes code more readable for developers.",
              simpleExplanation: "Non-semantic HTML is like a book with no chapter titles or table of contents — just blocks of text. Semantic HTML adds chapters (<section>), headlines (<header>), sidebars (<aside>), so both humans and machines can navigate the content.",
              whyItIsUsed: "Screen readers use semantic tags to help visually impaired users navigate. Google uses them to understand page structure for ranking. Developers can read <nav> and instantly know it's navigation, while <div class='nav'> requires guessing.",
              realWorldAnalogy: "A newspaper has clear sections: headline, articles, sidebar ads, footer. Semantic HTML mirrors this structure in code.",
              syntax: "<header>Site banner/logo</header>\n<nav>Navigation links</nav>\n<main>\n  <article>\n    <h1>Title</h1>\n    <section>Content block</section>\n  </article>\n  <aside>Sidebar</aside>\n</main>\n<footer>Copyright</footer>",
              explanation: "<header>: Introductory content or navigation container — typically site logo and nav.\n<nav>: Navigation links — main menu, breadcrumbs, pagination.\n<main>: The primary unique content of the page. Only one <main> per page.\n<article>: Self-contained content that makes sense independently — blog post, news article, comment.\n<section>: Thematic grouping of content with a heading.\n<aside>: Content tangentially related — sidebars, callout boxes, ads.\n<footer>: Footer of nearest sectioning content — copyright, contact links.\n\nThese tags carry no visual styling by default — they behave like <div> but with semantic meaning.",
              examples: "A blog page: <header> with logo and nav, <main> with <article> for each post, <aside> for author bio, <footer> with copyright.",
              codeExamples: "<!DOCTYPE html>\n<html lang=\"en\">\n<head><title>Blog</title></head>\n<body>\n  <header>\n    <h1>My Blog</h1>\n    <nav><a href=\"/\">Home</a> <a href=\"/about\">About</a></nav>\n  </header>\n  <main>\n    <article>\n      <h2>First Post</h2>\n      <p>Content here...</p>\n    </article>\n  </main>\n  <aside>Author bio</aside>\n  <footer>&copy; 2024</footer>\n</body>\n</html>",
              output: "A structured page where screen readers can announce 'navigation', 'main content', 'article' sections automatically.",
              stepByStep: "1. Replace outer <div> wrappers with <header>, <main>, <footer>.\n2. Use <nav> for navigation menus.\n3. Wrap independent content in <article>.\n4. Group related content with <section> (with a heading).\n5. Put supplementary content in <aside>.\n6. Validate with W3C validator.",
              keyConcepts: "- Semantic tags describe meaning, not appearance\n- <main> is unique per page\n- <article> is self-contained\n- <section> needs a heading\n- Improves accessibility and SEO\n- No visual difference from <div> by default",
              memoryTrick: "HNAM-AF: Header, Nav, Article, Main — Aside, Footer. The structure of every web page.",
              commonMistakes: "1. Using <section> without a heading — use <div> instead for non-thematic grouping.\n2. Multiple <main> elements on one page.\n3. Wrapping everything in <article> — only self-contained, redistributable content.\n4. Using semantic tags purely for styling (use CSS classes for that).",
              interviewPoints: "Q: What's the difference between <section> and <div>? A: <section> represents a thematic grouping with a heading; <div> has no semantic meaning.\nQ: Why does semantic HTML help SEO? A: Search engines can identify navigation, main content, and articles to better index the page.",
              summary: "- Use semantic tags for meaning: header, nav, main, article, section, aside, footer\n- Improves accessibility for screen readers\n- Helps SEO by giving structure to crawlers\n- No visual change — styling is still via CSS\n- One <main> per page, <article> for self-contained content",
              notes: "Always add lang attribute to <html> and use proper heading hierarchy (h1→h2→h3) within sections.",
              resources: "[MDN Semantic HTML](https://developer.mozilla.org/en-US/docs/Glossary/Semantics#semantics_in_html)"
            },
            mcqs: [
              { question: "Which HTML5 element represents the main unique content of a page?", optionA: "<section>", optionB: "<article>", optionC: "<main>", optionD: "<div>", correctAnswer: "C", explanation: "<main> marks the dominant content unique to the page. Only one <main> per page.", difficulty: "EASY" },
              { question: "Which element should wrap self-contained content like a blog post?", optionA: "<section>", optionB: "<article>", optionC: "<aside>", optionD: "<main>", correctAnswer: "B", explanation: "<article> represents self-contained content that could be independently distributed or syndicated.", difficulty: "MEDIUM" },
              { question: "How do semantic elements help accessibility?", optionA: "They add visual styling", optionB: "Screen readers use them to announce page regions and enable keyboard navigation", optionC: "They load the page faster", optionD: "They prevent errors", correctAnswer: "B", explanation: "Screen readers announce landmarks (navigation, main, complementary) allowing users to jump between sections.", difficulty: "MEDIUM" }
            ],
            practice: { title: "Semantic Page Structure", description: "Convert a page that uses only <div> elements into proper semantic HTML5 using header, nav, main, article, section, aside, and footer.", difficulty: "EASY", topic: "HTML5", input: "A page with divs for header, nav, content, sidebar, footer", output: "Same page using semantic elements", examples: "<div class='header'> → <header>", expectedBehavior: "All major page sections use appropriate semantic elements", constraints: "Must pass W3C validation", sourceType: "NATIVE", isLeetCode: false },
            assignment: null
          },
          {
            name: "CSS Flexbox & Grid",
            slug: "css-flexbox-grid",
            reqPractice: true,
            reqAssignment: false,
            lesson: {
              title: "CSS Flexbox & Grid Layouts",
              introduction: "Flexbox is a one-dimensional layout system (row OR column) for distributing space among items. Grid is a two-dimensional layout system (rows AND columns) for creating complex page layouts. Together they replace the float/clearfix hacks that plagued CSS for years.",
              simpleExplanation: "Flexbox arranges items in a single line (like beads on a string). Grid arranges items in a table-like grid (like a chessboard). Use Flexbox for navbars and card rows; use Grid for full page layouts.",
              whyItIsUsed: "Before Flexbox/Grid, centering a div was notoriously difficult. Now `display: flex; justify-content: center; align-items: center` centers anything perfectly. Grid enables responsive page layouts without media query hacks.",
              realWorldAnalogy: "Flexbox is like arranging books on a single shelf — you control spacing, alignment, and order. Grid is like arranging furniture in a room — you define rows and columns and place items in specific cells.",
              syntax: "/* Flexbox */\n.container { display: flex; justify-content: space-between; align-items: center; }\n\n/* Grid */\n.layout { display: grid; grid-template-columns: 1fr 3fr 1fr; gap: 1rem; }",
              explanation: "Flexbox properties:\n- display: flex — makes container a flex container.\n- flex-direction: row (default) or column.\n- justify-content: flex-start, center, space-between, space-around, space-evenly — distributes items along main axis.\n- align-items: stretch (default), center, flex-start, flex-end — aligns items on cross axis.\n- flex-wrap: wrap — allows items to wrap to next line.\n- flex: 1 on a child — makes it grow to fill available space.\n\nGrid properties:\n- display: grid — makes container a grid container.\n- grid-template-columns: 200px 1fr 1fr — defines column sizes (fr = fraction of remaining space).\n- grid-template-rows: auto 1fr auto — defines row sizes.\n- gap: 1rem — spacing between grid cells.\n- grid-column: 1 / 3 — span a child across columns.\n- Named areas: grid-template-areas: 'header header' 'sidebar main' 'footer footer';",
              examples: "Flexbox navbar: display:flex with space-between puts logo left, links right.\nGrid page layout: 3-column layout with grid-template-columns: 200px 1fr 300px gives sidebar-content-aside.",
              codeExamples: "/* Center anything */\n.center {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 100vh;\n}\n\n/* Responsive grid */\n.card-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));\n  gap: 1.5rem;\n}",
              output: ".center → perfectly centered child element\n.card-grid → responsive cards that auto-wrap, minimum 300px wide",
              stepByStep: "1. Choose Flexbox for 1D layouts (navbar, card row, centering).\n2. Choose Grid for 2D layouts (page layout, dashboard, image gallery).\n3. Set display: flex or display: grid on the container.\n4. Use justify-content and align-items for Flexbox alignment.\n5. Use grid-template-columns and gap for Grid layout.\n6. Use repeat(auto-fill, minmax()) for responsive grids.",
              keyConcepts: "- Flexbox: 1D layout (row or column)\n- Grid: 2D layout (rows and columns)\n- justify-content: main axis alignment\n- align-items: cross axis alignment\n- fr unit: fraction of available space\n- repeat(auto-fill, minmax()): responsive grid",
              memoryTrick: "Justify = main axis (J for Journey along the road). Align = cross axis (A for Across the road).",
              commonMistakes: "1. Using Flexbox for a full page layout — use Grid for 2D.\n2. Forgetting flex-wrap: wrap — items overflow instead of wrapping.\n3. Using fixed pixel widths in Grid instead of fr units — kills responsiveness.\n4. Confusing justify-content (main axis) with align-items (cross axis).",
              interviewPoints: "Q: When to use Flexbox vs Grid? A: Flexbox for 1D (single row/column). Grid for 2D (full layouts).\nQ: How do you make a responsive card grid? A: grid-template-columns: repeat(auto-fill, minmax(250px, 1fr))",
              summary: "- Flexbox: 1D alignment with justify-content and align-items\n- Grid: 2D layouts with grid-template-columns/rows\n- fr unit for fractional sizing\n- auto-fill + minmax for responsive grids\n- Use both: Grid for page structure, Flexbox for component internals",
              notes: "CSS Grid is supported in all modern browsers. Use it confidently.",
              resources: "[CSS Tricks Flexbox Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)\n[CSS Tricks Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)"
            },
            mcqs: [
              { question: "Which CSS property centers items along the main axis in Flexbox?", optionA: "align-items", optionB: "justify-content", optionC: "text-align", optionD: "margin: auto", correctAnswer: "B", explanation: "justify-content controls alignment along the main axis (horizontal by default in flex-direction: row).", difficulty: "EASY" },
              { question: "What does grid-template-columns: 1fr 2fr mean?", optionA: "Two columns of equal width", optionB: "First column is 1px, second is 2px", optionC: "First column gets 1/3 of space, second gets 2/3", optionD: "Two fixed-width columns", correctAnswer: "C", explanation: "fr is a fractional unit. 1fr + 2fr = 3 parts total. First column gets 1/3, second gets 2/3 of available space.", difficulty: "MEDIUM" },
              { question: "How do you create a responsive grid that auto-wraps cards with minimum 300px width?", optionA: "grid-template-columns: 300px 300px", optionB: "grid-template-columns: repeat(auto-fill, minmax(300px, 1fr))", optionC: "flex-wrap: wrap", optionD: "display: inline-grid", correctAnswer: "B", explanation: "auto-fill creates as many columns as fit, minmax(300px, 1fr) ensures each is at least 300px but can grow.", difficulty: "HARD" }
            ],
            practice: { title: "Flexbox & Grid Layout", description: "Create a responsive page with a fixed header (Flexbox navbar), a 2-column Grid layout (sidebar + main content), and a footer.", difficulty: "MEDIUM", topic: "CSS Layouts", input: "HTML structure with header, sidebar, main, footer", output: "Responsive layout that stacks on mobile", examples: "Desktop: sidebar left, main right. Mobile: stacked vertically.", expectedBehavior: "Proper Flexbox navbar and Grid page layout", constraints: "No float or position hacks", sourceType: "NATIVE", isLeetCode: false },
            assignment: null
          },
          {
            name: "JavaScript ES6+",
            slug: "javascript-es6-plus",
            reqPractice: true,
            reqAssignment: false,
            lesson: {
              title: "JavaScript ES6+ Modern Features",
              introduction: "ES6 (ECMAScript 2015) was the biggest update to JavaScript, introducing let/const, arrow functions, template literals, destructuring, classes, modules, Promises, and more. Subsequent versions added async/await (ES2017), optional chaining (ES2020), and nullish coalescing. Modern JavaScript development requires fluency in these features.",
              simpleExplanation: "ES6 is like upgrading from a flip phone to a smartphone. You could make calls before, but now you have apps (modules), shortcuts (arrow functions), and smart assistants (Promises/async-await) built in.",
              whyItIsUsed: "ES6+ features reduce boilerplate, prevent common bugs (let/const vs var), and enable clean asynchronous code. Every modern framework (React, Vue, Node.js) relies heavily on ES6+ syntax.",
              realWorldAnalogy: "Destructuring is like ordering a combo meal and immediately separating the burger, fries, and drink onto your tray — instead of reaching into the bag every time.",
              syntax: "const name = 'World';\nconst greet = (n) => `Hello, ${n}!`;\nconst { x, y } = { x: 1, y: 2 };\nconst [first, ...rest] = [1, 2, 3];\nconst data = await fetch('/api');",
              explanation: "let/const vs var: let and const are block-scoped (inside {}), var is function-scoped. const prevents reassignment (but objects/arrays are still mutable). Always prefer const, use let when reassignment is needed, never use var.\n\nArrow functions: (params) => expression. Shorter syntax. They don't have their own 'this' — they inherit from the surrounding scope (lexical this). This fixes the classic 'this' binding problem in callbacks.\n\nDestructuring: Extract values from objects ({ name, age } = person) or arrays ([first, second] = arr). Spread operator (...) copies arrays/objects or collects remaining elements.\n\nPromises: Represent eventual completion or failure of async operations. .then() for success, .catch() for errors. async/await is syntactic sugar: 'await' pauses until the Promise resolves, making async code look synchronous.\n\nOptional chaining: user?.address?.city returns undefined instead of throwing if any part is null/undefined. Nullish coalescing: value ?? 'default' returns 'default' only for null/undefined (not for 0 or '').",
              examples: "Without destructuring: const name = person.name; const age = person.age;\nWith destructuring: const { name, age } = person;\n\nWithout async/await: fetch(url).then(r => r.json()).then(data => console.log(data))\nWith async/await: const r = await fetch(url); const data = await r.json();",
              codeExamples: "// Destructuring + spread\nconst { name, ...rest } = { name: 'Alice', age: 25, city: 'NYC' };\n// name = 'Alice', rest = { age: 25, city: 'NYC' }\n\n// Async/await with error handling\nasync function getUser(id) {\n  try {\n    const res = await fetch(`/api/users/${id}`);\n    if (!res.ok) throw new Error('Not found');\n    return await res.json();\n  } catch (err) {\n    console.error(err.message);\n  }\n}",
              output: "name → 'Alice'\nrest → { age: 25, city: 'NYC' }\ngetUser(1) → { id: 1, name: '...' } or error message",
              stepByStep: "1. Replace var with const (or let if reassigned).\n2. Convert function expressions to arrow functions.\n3. Use template literals instead of string concatenation.\n4. Destructure objects/arrays at function parameters.\n5. Replace .then() chains with async/await.\n6. Use optional chaining for safe property access.",
              keyConcepts: "- const/let are block-scoped, var is function-scoped\n- Arrow functions inherit 'this' from surrounding scope\n- Destructuring extracts values from objects/arrays\n- Spread (...) copies and merges\n- async/await makes Promises readable\n- Optional chaining ?. prevents null errors",
              memoryTrick: "CLA-DSP: Const/Let, Arrow functions, Destructuring, Spread, Promises. The five pillars of modern JS.",
              commonMistakes: "1. Using var — causes hoisting bugs and scope leaks.\n2. Forgetting that arrow functions don't have their own 'this' — can't use them as object methods that reference 'this'.\n3. Not awaiting Promises — the function returns a Promise object instead of the resolved value.\n4. Mutating const objects — const prevents reassignment, not mutation. Use Object.freeze() for immutability.",
              interviewPoints: "Q: Difference between let and const? A: Both are block-scoped. const prevents reassignment but not mutation of objects.\nQ: What does the spread operator do? A: Expands an iterable into individual elements. Used for copying arrays, merging objects, and rest parameters.",
              summary: "- const/let replace var (block-scoped)\n- Arrow functions: shorter, lexical 'this'\n- Destructuring extracts values cleanly\n- Spread/rest: copy, merge, collect\n- async/await: clean asynchronous code\n- Optional chaining: safe property access",
              notes: "All modern browsers support ES6+. Node.js 14+ supports all features. Use Babel for older environments.",
              resources: "[JavaScript.info ES6](https://javascript.info/)\n[MDN JavaScript Reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript)"
            },
            mcqs: [
              { question: "What is the difference between let and var?", optionA: "let is function-scoped, var is block-scoped", optionB: "let is block-scoped, var is function-scoped", optionC: "They are identical", optionD: "let can't be reassigned", correctAnswer: "B", explanation: "let is block-scoped (inside {}), var is function-scoped. This prevents many common scoping bugs.", difficulty: "EASY" },
              { question: "What does async/await do?", optionA: "Makes code run in parallel", optionB: "Pauses execution until a Promise resolves, making async code look synchronous", optionC: "Creates a new thread", optionD: "Replaces callbacks entirely", correctAnswer: "B", explanation: "await pauses the async function until the Promise settles, allowing sequential-looking async code.", difficulty: "MEDIUM" },
              { question: "Why can't arrow functions be used as constructors (with 'new')?", optionA: "They are too short", optionB: "They don't have their own 'this' or prototype property", optionC: "JavaScript doesn't allow it for security", optionD: "They can be used as constructors", correctAnswer: "B", explanation: "Arrow functions don't have their own 'this' binding or a prototype property, which constructors require.", difficulty: "HARD" }
            ],
            practice: { title: "ES6 Refactoring", description: "Refactor a legacy JavaScript function that uses var, function expressions, string concatenation, and .then() chains into modern ES6+ using const/let, arrow functions, template literals, destructuring, and async/await.", difficulty: "MEDIUM", topic: "JavaScript ES6+", input: "Legacy JS function with var, function keyword, concatenation", output: "Modern ES6+ equivalent", examples: "var name = obj.name → const { name } = obj", expectedBehavior: "Same functionality with modern syntax", constraints: "Must use const/let, arrow functions, destructuring, async/await", sourceType: "NATIVE", isLeetCode: false },
            assignment: null
          }
        ]
      },
      {
        name: "Stage 2: Backend Development",
        concepts: [
          {
            name: "Node.js & Express",
            slug: "nodejs-express",
            reqPractice: true,
            reqAssignment: false,
            lesson: {
              title: "Node.js & Express — Server-Side JavaScript",
              introduction: "Node.js runs JavaScript outside the browser using Chrome's V8 engine. Its event-driven, non-blocking I/O model makes it excellent for data-intensive real-time applications. Express is the most popular Node.js web framework, providing routing, middleware, and HTTP utilities.",
              simpleExplanation: "Node.js is like a restaurant with one waiter (single thread) who takes orders and passes them to the kitchen (OS) without waiting — they immediately serve the next customer. Express is the menu and ordering system that structures how requests are handled.",
              whyItIsUsed: "Node.js handles thousands of concurrent connections with a single thread (vs Apache's thread-per-request). Express simplifies building REST APIs with clean routing and middleware chains. Together they power the backends of Netflix, Uber, and PayPal.",
              realWorldAnalogy: "The event loop is like a call center operator who puts callers on hold (non-blocking), serves each caller when their information is ready, and never waits idle.",
              syntax: "const express = require('express');\nconst app = express();\napp.get('/api/users', (req, res) => res.json({ users: [] }));\napp.listen(3000);",
              explanation: "The Event Loop: Node.js runs a single-threaded event loop. When an I/O operation (database query, file read) is initiated, Node delegates it to the OS and continues processing other requests. When the I/O completes, a callback is placed in the event queue and executed.\n\nExpress middleware chain: Middleware functions have access to req, res, and next(). They execute in order: request → middleware1 → middleware2 → route handler → response. Use for logging, authentication, parsing, error handling.\n\nRequest lifecycle: Client sends HTTP request → Express matches route → middleware chain executes → handler processes request → res.json()/res.send() sends response.",
              examples: "Body parsing middleware: app.use(express.json()) parses JSON request bodies.\nAuth middleware: Check JWT token, attach user to req.user, call next().\nError middleware: (err, req, res, next) — 4 parameters, Express routes errors here.",
              codeExamples: "const express = require('express');\nconst app = express();\napp.use(express.json());\n\n// Middleware\nconst logger = (req, res, next) => {\n  console.log(`${req.method} ${req.url}`);\n  next();\n};\napp.use(logger);\n\n// Routes\napp.get('/api/users', (req, res) => {\n  res.json([{ id: 1, name: 'Alice' }]);\n});\napp.post('/api/users', (req, res) => {\n  const { name } = req.body;\n  res.status(201).json({ id: 2, name });\n});\n\napp.listen(3000, () => console.log('Server on :3000'));",
              output: "GET /api/users → [{ id: 1, name: 'Alice' }]\nPOST /api/users with { name: 'Bob' } → { id: 2, name: 'Bob' }",
              stepByStep: "1. Initialize project: npm init -y, npm install express.\n2. Create app: const app = express().\n3. Add middleware: app.use(express.json()) for JSON parsing.\n4. Define routes: app.get(), app.post(), etc.\n5. Start server: app.listen(port).\n6. Add error handling middleware last.",
              keyConcepts: "- Event loop: single-threaded, non-blocking I/O\n- Middleware: req → fn → fn → fn → response\n- next() passes control to next middleware\n- Route parameters: /users/:id → req.params.id\n- Query strings: /users?page=2 → req.query.page\n- express.json() parses JSON bodies",
              memoryTrick: "Middleware is like an assembly line — each station (function) processes the request and passes it to next().",
              commonMistakes: "1. Forgetting next() in middleware — request hangs forever.\n2. Not handling async errors — unhandled Promise rejections crash the server.\n3. Putting error middleware before routes — it must be defined last.\n4. Blocking the event loop with CPU-heavy synchronous operations.",
              interviewPoints: "Q: How does Node.js handle concurrency with a single thread? A: The event loop delegates I/O to the OS and processes callbacks when they complete.\nQ: What's the difference between app.use() and app.get()? A: app.use() matches all HTTP methods; app.get() only matches GET requests.",
              summary: "- Node.js: event-driven, non-blocking I/O, single-threaded\n- Express: routing, middleware, HTTP utilities\n- Middleware chain: functions with (req, res, next)\n- Always call next() or send a response\n- Error middleware has 4 parameters",
              notes: "Use nodemon for auto-restart during development: npx nodemon server.js",
              resources: "[Express.js Guide](https://expressjs.com/en/guide/routing.html)"
            },
            mcqs: [
              { question: "What makes Node.js efficient for handling many concurrent connections?", optionA: "It uses one thread per connection", optionB: "Non-blocking I/O with a single-threaded event loop", optionC: "It compiles to machine code", optionD: "It uses multiple processes automatically", correctAnswer: "B", explanation: "Node delegates I/O operations to the OS and continues processing, handling thousands of connections without creating threads.", difficulty: "MEDIUM" },
              { question: "What happens if you forget to call next() in Express middleware?", optionA: "The next middleware runs anyway", optionB: "An error is thrown", optionC: "The request hangs — no response is sent", optionD: "The server restarts", correctAnswer: "C", explanation: "Without next() or a response, the request sits in the middleware forever, eventually timing out.", difficulty: "EASY" },
              { question: "How does Express identify error-handling middleware?", optionA: "By the function name", optionB: "By having exactly 4 parameters: (err, req, res, next)", optionC: "By the .error() method", optionD: "By a special decorator", correctAnswer: "B", explanation: "Express uses the function's parameter count. Exactly 4 parameters signals it's an error handler.", difficulty: "MEDIUM" }
            ],
            practice: { title: "Express REST API", description: "Build an Express API with GET /api/items (list all), POST /api/items (create), GET /api/items/:id (get one), DELETE /api/items/:id (delete). Use an in-memory array.", difficulty: "MEDIUM", topic: "Node.js Express", input: "HTTP requests to the API endpoints", output: "JSON responses with proper status codes", examples: "POST { name: 'Widget' } → 201 { id: 1, name: 'Widget' }", expectedBehavior: "CRUD operations on an in-memory array", constraints: "Use express.json() middleware", sourceType: "NATIVE", isLeetCode: false },
            assignment: null
          },
          {
            name: "REST API Design",
            slug: "rest-api-design",
            reqPractice: true,
            reqAssignment: false,
            lesson: {
              title: "REST API Design Best Practices",
              introduction: "REST (Representational State Transfer) is an architectural style for web APIs. It uses HTTP methods to perform CRUD operations on resources identified by URLs. Well-designed REST APIs are intuitive, consistent, and follow conventions that developers worldwide recognize.",
              simpleExplanation: "A REST API is like a library catalog system. Resources (books) have addresses (URLs). You can GET a book, POST a new one, PUT to update, DELETE to remove. The catalog follows consistent rules everyone understands.",
              whyItIsUsed: "REST is the standard for web APIs because HTTP is universal, JSON is lightweight, and the conventions are simple. Any client (browser, mobile app, IoT device) can consume a REST API.",
              realWorldAnalogy: "Like a standardized restaurant menu: appetizers (collection endpoints), each dish has a number (resource ID), you can order (POST), modify (PUT), or cancel (DELETE) using the same consistent system.",
              syntax: "GET    /api/v1/users          → List users (200)\nGET    /api/v1/users/42        → Get user 42 (200 or 404)\nPOST   /api/v1/users           → Create user (201)\nPUT    /api/v1/users/42        → Replace user 42 (200)\nPATCH  /api/v1/users/42        → Partial update (200)\nDELETE /api/v1/users/42        → Delete (204)",
              explanation: "Resource naming: Use nouns, not verbs. /users not /getUsers. Use plurals: /users/42 not /user/42.\n\nHTTP methods map to CRUD: GET=Read, POST=Create, PUT=Full update, PATCH=Partial update, DELETE=Remove.\n\nStatus codes:\n- 200 OK: Successful GET/PUT/PATCH\n- 201 Created: Successful POST (include Location header)\n- 204 No Content: Successful DELETE\n- 400 Bad Request: Invalid input\n- 401 Unauthorized: Not authenticated\n- 403 Forbidden: Authenticated but not authorized\n- 404 Not Found: Resource doesn't exist\n- 422 Unprocessable Entity: Valid syntax but semantic errors\n- 500 Internal Server Error: Server bug\n\nPagination: GET /users?page=2&limit=20. Return total count in response.\nFiltering: GET /users?role=admin&active=true.\nSorting: GET /users?sort=name&order=asc.\nVersioning: /api/v1/users — version in URL path.",
              examples: "Good: GET /api/v1/orders/123/items → items for order 123 (nested resources).\nBad: GET /api/v1/getOrderItems?orderId=123 → verb in URL, query parameter for resource.",
              codeExamples: "// Express REST API with proper patterns\napp.get('/api/v1/users', async (req, res) => {\n  const { page = 1, limit = 20 } = req.query;\n  const users = await db.users.findMany({ skip: (page-1)*limit, take: limit });\n  const total = await db.users.count();\n  res.json({ data: users, page, limit, total });\n});\n\napp.post('/api/v1/users', async (req, res) => {\n  const user = await db.users.create({ data: req.body });\n  res.status(201).json(user);\n});\n\napp.delete('/api/v1/users/:id', async (req, res) => {\n  await db.users.delete({ where: { id: +req.params.id } });\n  res.status(204).send();\n});",
              output: "GET /api/v1/users?page=1&limit=2 → { data: [...], page: 1, limit: 2, total: 50 }\nDELETE /api/v1/users/42 → 204 No Content",
              stepByStep: "1. Identify resources (nouns): users, orders, products.\n2. Define endpoints with HTTP methods.\n3. Use proper status codes.\n4. Add pagination for list endpoints.\n5. Version your API.\n6. Return consistent error responses.\n7. Document with OpenAPI/Swagger.",
              keyConcepts: "- Nouns for URLs, HTTP methods for verbs\n- Consistent status codes\n- Pagination with page/limit\n- Nested resources: /orders/:id/items\n- API versioning: /api/v1/\n- Error responses with message and status",
              memoryTrick: "CRUD = POST-GET-PUT-DELETE. Create-Read-Update-Delete. Status families: 2xx=success, 4xx=client error, 5xx=server error.",
              commonMistakes: "1. Using verbs in URLs: /getUsers instead of GET /users.\n2. Returning 200 for errors — always use proper status codes.\n3. No pagination — returning 10,000 records crashes clients.\n4. Inconsistent error response format.",
              interviewPoints: "Q: PUT vs PATCH? A: PUT replaces the entire resource, PATCH updates specific fields.\nQ: What's idempotent? A: Same request produces same result. GET, PUT, DELETE are idempotent. POST is not.",
              summary: "- Resources as nouns in URLs\n- HTTP methods for CRUD operations\n- Proper status codes (201, 204, 400, 404)\n- Pagination, filtering, sorting\n- Version your API in the URL\n- Consistent error response format",
              notes: "Use Postman for testing APIs. Use Swagger/OpenAPI for documentation.",
              resources: "[REST API Best Practices](https://restfulapi.net/)"
            },
            mcqs: [
              { question: "Which HTTP status code should be returned after successfully creating a resource?", optionA: "200 OK", optionB: "201 Created", optionC: "204 No Content", optionD: "202 Accepted", correctAnswer: "B", explanation: "201 Created indicates a new resource was successfully created. Include the created resource in the response body.", difficulty: "EASY" },
              { question: "What is the difference between PUT and PATCH?", optionA: "PUT is faster", optionB: "PUT replaces the entire resource, PATCH updates specific fields", optionC: "PATCH creates resources", optionD: "They are identical", correctAnswer: "B", explanation: "PUT sends a complete replacement. PATCH sends only the fields that should change.", difficulty: "MEDIUM" },
              { question: "Which HTTP method is NOT idempotent?", optionA: "GET", optionB: "PUT", optionC: "DELETE", optionD: "POST", correctAnswer: "D", explanation: "POST creates a new resource each time — calling it twice creates two resources. GET, PUT, DELETE produce the same result regardless of repetition.", difficulty: "HARD" }
            ],
            practice: { title: "API Design Review", description: "Given a set of poorly designed API endpoints (using verbs, wrong status codes, no pagination), redesign them following REST best practices.", difficulty: "MEDIUM", topic: "REST API", input: "GET /getAllUsers, POST /deleteUser/5, GET /searchUser?name=bob", output: "GET /api/v1/users, DELETE /api/v1/users/5, GET /api/v1/users?name=bob", examples: "POST /createOrder → POST /api/v1/orders", expectedBehavior: "All endpoints follow REST conventions", constraints: "Use proper HTTP methods and status codes", sourceType: "NATIVE", isLeetCode: false },
            assignment: null
          },
          {
            name: "Database Design & SQL",
            slug: "database-design-sql",
            reqPractice: true,
            reqAssignment: false,
            lesson: {
              title: "Relational Database Design & SQL",
              introduction: "Relational databases store data in tables (relations) with rows and columns. SQL (Structured Query Language) is the standard language for querying and manipulating this data. Proper database design through normalization prevents data duplication, inconsistencies, and update anomalies.",
              simpleExplanation: "A relational database is like a well-organized spreadsheet system where tables are linked together. Instead of repeating a customer's address in every order, you store the address once in a Customers table and reference it from the Orders table.",
              whyItIsUsed: "Relational databases guarantee ACID properties (Atomicity, Consistency, Isolation, Durability) — critical for financial transactions, user data, and any application where data integrity matters. SQL is universal across PostgreSQL, MySQL, SQLite, SQL Server.",
              realWorldAnalogy: "Normalization is like organizing a library card catalog. Instead of writing the full publisher info on every book card, you give each publisher an ID and reference it — update the publisher's address once, and all books are updated.",
              syntax: "CREATE TABLE users (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  name TEXT NOT NULL,\n  email TEXT UNIQUE NOT NULL\n);\nSELECT u.name, o.total\nFROM users u\nJOIN orders o ON u.id = o.user_id\nWHERE o.total > 100;",
              explanation: "Normalization forms:\n- 1NF: Each cell contains a single value (no arrays or comma-separated lists).\n- 2NF: 1NF + every non-key column depends on the entire primary key (no partial dependencies).\n- 3NF: 2NF + no transitive dependencies (non-key columns don't depend on other non-key columns).\n\nKeys: Primary key uniquely identifies a row. Foreign key references a primary key in another table, creating relationships.\n\nJOINs:\n- INNER JOIN: Returns rows that match in both tables.\n- LEFT JOIN: Returns all left table rows + matching right rows (NULL if no match).\n- RIGHT JOIN: Opposite of LEFT.\n\nTransactions (ACID):\n- Atomicity: All operations succeed or all fail.\n- Consistency: DB moves from one valid state to another.\n- Isolation: Concurrent transactions don't interfere.\n- Durability: Committed data survives crashes.",
              examples: "Without normalization: Orders table has customer_name, customer_email repeated in every row. Customer changes email → must update every order row.\nWith normalization: Customers table + Orders table linked by customer_id. Update email once in Customers.",
              codeExamples: "-- Create tables with foreign key\nCREATE TABLE orders (\n  id INTEGER PRIMARY KEY,\n  user_id INTEGER REFERENCES users(id),\n  total DECIMAL(10,2),\n  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);\n\n-- Join query with aggregation\nSELECT u.name, COUNT(o.id) as order_count, SUM(o.total) as total_spent\nFROM users u\nLEFT JOIN orders o ON u.id = o.user_id\nGROUP BY u.id, u.name\nHAVING SUM(o.total) > 500\nORDER BY total_spent DESC;",
              output: "name       | order_count | total_spent\nAlice      | 12          | 1450.00\nBob        | 8           | 890.50",
              stepByStep: "1. Identify entities (users, orders, products).\n2. Define attributes for each entity.\n3. Identify relationships (one-to-many, many-to-many).\n4. Set primary keys and foreign keys.\n5. Normalize to 3NF.\n6. Consider denormalization for read-heavy queries.\n7. Add indexes on frequently queried columns.",
              keyConcepts: "- Tables, rows, columns\n- Primary key: unique identifier\n- Foreign key: links tables\n- Normalization: 1NF → 2NF → 3NF\n- ACID transactions\n- JOIN: INNER, LEFT, RIGHT\n- GROUP BY + HAVING for aggregation",
              memoryTrick: "ACID: Atomic (all or nothing), Consistent (valid states), Isolated (no interference), Durable (permanent).",
              commonMistakes: "1. Storing comma-separated values in a column — violates 1NF.\n2. Not using foreign keys — allows orphan records.\n3. Over-normalizing — sometimes denormalization improves read performance.\n4. Using SELECT * in production — fetches unnecessary columns.",
              interviewPoints: "Q: What's the difference between WHERE and HAVING? A: WHERE filters rows before grouping, HAVING filters groups after aggregation.\nQ: What's a LEFT JOIN? A: Returns all rows from the left table and matching rows from the right. Non-matching right rows are NULL.",
              summary: "- Relational DBs use tables linked by keys\n- Normalization prevents data duplication\n- SQL: SELECT, JOIN, GROUP BY, HAVING\n- ACID guarantees data integrity\n- Foreign keys maintain referential integrity\n- Index frequently queried columns",
              notes: "Start with PostgreSQL for production apps. SQLite for prototyping and embedded apps.",
              resources: "[SQLBolt Interactive Lessons](https://sqlbolt.com/)\n[PostgreSQL Tutorial](https://www.postgresqltutorial.com/)"
            },
            mcqs: [
              { question: "What does 1NF (First Normal Form) require?", optionA: "No duplicate rows", optionB: "Each cell contains a single atomic value (no lists or arrays)", optionC: "Every table has a primary key", optionD: "No null values", correctAnswer: "B", explanation: "1NF requires that each column holds a single value — no comma-separated lists or nested structures.", difficulty: "EASY" },
              { question: "What does a LEFT JOIN return when there's no match in the right table?", optionA: "The row is excluded", optionB: "An error occurs", optionC: "The left table row is returned with NULL values for right table columns", optionD: "The right table row is duplicated", correctAnswer: "C", explanation: "LEFT JOIN returns ALL rows from the left table. If no matching right table row exists, those columns are filled with NULL.", difficulty: "MEDIUM" },
              { question: "What does the 'A' in ACID stand for?", optionA: "Available", optionB: "Asynchronous", optionC: "Atomicity — all operations succeed or all fail", optionD: "Aggregation", correctAnswer: "C", explanation: "Atomicity ensures a transaction is treated as a single unit — either all changes commit or none do (rollback).", difficulty: "EASY" }
            ],
            practice: { title: "SQL Query Challenge", description: "Write SQL queries to: 1) Find users who have placed more than 5 orders, 2) Get the top 3 products by total sales revenue, 3) Find users who have never placed an order (use LEFT JOIN).", difficulty: "MEDIUM", topic: "SQL", input: "Tables: users(id,name), orders(id,user_id,total), order_items(id,order_id,product_id,quantity,price), products(id,name,price)", output: "Query results matching requirements", examples: "SELECT u.name FROM users u LEFT JOIN orders o ON u.id=o.user_id WHERE o.id IS NULL", expectedBehavior: "Correct SQL queries returning expected results", constraints: "Use JOINs, GROUP BY, HAVING as needed", sourceType: "NATIVE", isLeetCode: false },
            assignment: null
          }
        ]
      },
      {
        name: "Stage 3: Deployment & DevOps Basics",
        concepts: [
          {
            name: "Git Workflow",
            slug: "git-workflow",
            reqPractice: false,
            reqAssignment: false,
            lesson: {
              title: "Git Version Control & Branching",
              introduction: "Git is a distributed version control system that tracks changes to code over time. Every developer has a full copy of the repository history. Branching allows parallel development of features, bug fixes, and experiments without affecting the main codebase.",
              simpleExplanation: "Git is like an infinite undo system for your entire project. Branches are like parallel universes where you can try things out — if they work, merge them back to the main timeline.",
              whyItIsUsed: "Without Git, teams would overwrite each other's work. Git enables collaboration, code review via pull requests, safe experimentation via branches, and the ability to roll back any mistake.",
              realWorldAnalogy: "Git branches are like drafting different versions of an essay on separate papers. You pick the best version (merge), or throw drafts away (delete branch) without losing the original.",
              syntax: "git init\ngit add .\ngit commit -m \"Initial commit\"\ngit branch feature/login\ngit checkout feature/login  # or: git switch feature/login\ngit merge feature/login\ngit push origin main",
              explanation: "Core workflow:\n1. Clone/init repository.\n2. Create feature branch: git checkout -b feature/name.\n3. Make changes, stage (git add), commit (git commit).\n4. Push branch: git push origin feature/name.\n5. Create pull request for code review.\n6. After approval, merge to main.\n\nMerge vs Rebase:\n- Merge: Creates a merge commit combining two branches. Preserves full history.\n- Rebase: Replays your commits on top of the target branch. Creates a linear history.\n\nGitflow: main (production) → develop (integration) → feature/* (development). Release branches for versioning. Hotfix branches for urgent production fixes.",
              examples: "Feature branch: git checkout -b feature/user-auth → develop auth → git push → PR → merge to main.\nHotfix: git checkout -b hotfix/security-fix main → fix → merge to main AND develop.",
              codeExamples: "# Typical feature workflow\ngit checkout -b feature/shopping-cart\n# ... make changes ...\ngit add -A\ngit commit -m \"Add shopping cart component\"\ngit push origin feature/shopping-cart\n# Create PR on GitHub, get review, merge\n\n# Rebase to keep history clean\ngit checkout feature/cart\ngit rebase main\n# Resolve conflicts if any, then:\ngit push --force-with-lease",
              output: "git log --oneline:\na1b2c3d Add shopping cart component\nd4e5f6g Add product listing\n7h8i9j0 Initial commit",
              stepByStep: "1. Always work on a feature branch, never directly on main.\n2. Write meaningful commit messages.\n3. Push regularly and create PRs for review.\n4. Keep branches short-lived (days, not weeks).\n5. Resolve merge conflicts carefully.\n6. Delete merged branches to keep the repo clean.",
              keyConcepts: "- Repository: full project history\n- Branch: independent line of development\n- Commit: snapshot of changes\n- Merge: combine branches\n- Rebase: replay commits on new base\n- Pull request: code review before merging",
              memoryTrick: "Git commands: Add (stage) → Commit (save) → Push (share). ACP — like a defibrillator for your code.",
              commonMistakes: "1. Committing directly to main without a branch.\n2. Giant commits with unrelated changes — commit often, commit small.\n3. Force pushing (git push -f) without --force-with-lease — can overwrite teammates' work.\n4. Not pulling before pushing — leads to rejected pushes.",
              interviewPoints: "Q: Merge vs rebase? A: Merge preserves history with a merge commit. Rebase creates a linear history by replaying commits. Use rebase for feature branches, merge for main.\nQ: What's git stash? A: Temporarily saves uncommitted changes so you can switch branches.",
              summary: "- Git tracks all code changes with full history\n- Branches enable parallel development\n- Feature branch workflow: branch → commit → PR → merge\n- Merge preserves history, rebase linearizes it\n- Always use pull requests for code review",
              notes: "Learn git log --oneline --graph for visualizing branch history. Use .gitignore to exclude node_modules, .env, etc.",
              resources: "[Git Handbook](https://guides.github.com/introduction/git-handbook/)"
            },
            mcqs: [
              { question: "What does 'git checkout -b feature/login' do?", optionA: "Deletes the login feature", optionB: "Creates a new branch named feature/login and switches to it", optionC: "Merges the login feature", optionD: "Pushes the login feature", correctAnswer: "B", explanation: "-b flag creates a new branch. checkout switches to it. Combined: create and switch in one command.", difficulty: "EASY" },
              { question: "What is the difference between merge and rebase?", optionA: "Merge is faster", optionB: "Merge creates a merge commit preserving history; rebase replays commits for a linear history", optionC: "Rebase deletes commits", optionD: "They do the same thing", correctAnswer: "B", explanation: "Merge combines branches with a merge commit. Rebase moves your commits to the tip of the target branch, creating a straight-line history.", difficulty: "MEDIUM" },
              { question: "Why should you avoid git push --force on shared branches?", optionA: "It's slower", optionB: "It can overwrite other developers' commits", optionC: "It doesn't work", optionD: "It creates too many branches", correctAnswer: "B", explanation: "Force push rewrites remote history. Other developers' commits that aren't in your local copy will be lost.", difficulty: "MEDIUM" }
            ],
            practice: null,
            assignment: null
          },
          {
            name: "Environment Variables & Configuration",
            slug: "environment-variables",
            reqPractice: false,
            reqAssignment: false,
            lesson: {
              title: "Environment Variables & Secrets Management",
              introduction: "Environment variables store configuration that varies between environments (development, staging, production) — database URLs, API keys, secrets, port numbers. They keep sensitive data out of source code and enable the same codebase to run in different environments without code changes.",
              simpleExplanation: "Environment variables are like a restaurant's recipe card that says 'add salt to taste' instead of 'add exactly 2g of salt'. Each chef (environment) adjusts the amount (value) without changing the recipe (code).",
              whyItIsUsed: "Hardcoding secrets (DB passwords, API keys) in source code means they're visible in Git history forever — a major security risk. Environment variables separate config from code, following the Twelve-Factor App methodology.",
              realWorldAnalogy: "Like having different phone numbers for work and personal. The phone (app) works the same way — the number (environment variable) determines who receives the call.",
              syntax: "# .env file\nDATABASE_URL=postgresql://user:pass@localhost:5432/mydb\nJWT_SECRET=my-super-secret-key\nPORT=3000\n\n# Access in Node.js\nprocess.env.DATABASE_URL\nprocess.env.JWT_SECRET",
              explanation: "dotenv package: Loads variables from a .env file into process.env. Install with npm install dotenv, then require('dotenv').config() at app startup.\n\n.env file: Key=value pairs, one per line. No spaces around '='. Comments with #.\n\n.gitignore: ALWAYS add .env to .gitignore. Never commit secrets to Git.\n\n.env.example: A template file (committed to Git) showing required variables with dummy values:\nDATABASE_URL=postgresql://user:password@localhost:5432/dbname\n\nProduction: Set environment variables through the hosting platform (Vercel, AWS, Heroku) rather than .env files.\n\nSecret management for teams: Use tools like HashiCorp Vault, AWS Secrets Manager, or GitHub Secrets for CI/CD.",
              examples: "Development: DATABASE_URL=sqlite:./dev.db\nProduction: DATABASE_URL=postgresql://prod-server:5432/proddb\nSame code, different behavior based on environment.",
              codeExamples: "// app.js\nrequire('dotenv').config();\nconst port = process.env.PORT || 3000;\nconst dbUrl = process.env.DATABASE_URL;\n\nif (!dbUrl) {\n  console.error('DATABASE_URL is required');\n  process.exit(1);\n}\n\napp.listen(port, () => console.log(`Server on :${port}`));",
              output: "Development: Server on :3000 (from .env)\nProduction: Server on :8080 (from platform env)",
              stepByStep: "1. Create .env file in project root.\n2. Add .env to .gitignore.\n3. Create .env.example with dummy values.\n4. Install dotenv: npm install dotenv.\n5. Load at app start: require('dotenv').config().\n6. Access via process.env.VARIABLE_NAME.\n7. Validate required variables at startup.",
              keyConcepts: "- Environment variables separate config from code\n- .env file for local development\n- NEVER commit .env to Git\n- .env.example as a template\n- process.env in Node.js\n- Platform env vars for production",
              memoryTrick: "Never commit secrets. If it starts with SECRET or KEY or PASSWORD, it belongs in .env, not in code.",
              commonMistakes: "1. Committing .env to Git — secrets visible in history forever.\n2. Not having .env.example — new developers don't know what variables are needed.\n3. Not validating required env vars at startup — app crashes later with cryptic errors.\n4. Using process.env in client-side code — it's undefined in the browser (use NEXT_PUBLIC_ prefix in Next.js).",
              interviewPoints: "Q: Why not hardcode configuration? A: Different environments need different values, and secrets in code are a security risk.\nQ: How do you handle env vars in production? A: Set them through the hosting platform's configuration, not through .env files.",
              summary: "- Store config in environment variables, not code\n- .env file for local development (gitignored)\n- .env.example for documentation (committed)\n- Validate required vars at startup\n- Use platform config for production secrets",
              notes: "Next.js: NEXT_PUBLIC_ prefix exposes variables to the browser. Without the prefix, they're server-only.",
              resources: "[Twelve-Factor App Config](https://12factor.net/config)"
            },
            mcqs: [
              { question: "Why should .env files never be committed to Git?", optionA: "They are too large", optionB: "They contain secrets (passwords, API keys) that would be exposed in version history", optionC: "Git doesn't support .env files", optionD: "They slow down the build", correctAnswer: "B", explanation: "Once committed, secrets remain in Git history even if deleted later. Anyone with repo access can see them.", difficulty: "EASY" },
              { question: "What is the purpose of a .env.example file?", optionA: "To store production secrets", optionB: "To document required environment variables with dummy/placeholder values", optionC: "To override .env in production", optionD: "To encrypt secrets", correctAnswer: "B", explanation: ".env.example is committed to Git as documentation showing what variables the app needs, with safe placeholder values.", difficulty: "MEDIUM" },
              { question: "How do you access environment variables in Node.js?", optionA: "env.get('VAR')", optionB: "process.env.VAR", optionC: "os.environ['VAR']", optionD: "System.getenv('VAR')", correctAnswer: "B", explanation: "Node.js provides process.env as an object containing all environment variables.", difficulty: "EASY" }
            ],
            practice: null,
            assignment: null
          },
          {
            name: "Cloud Deployment Basics",
            slug: "cloud-deployment-basics",
            reqPractice: false,
            reqAssignment: false,
            lesson: {
              title: "Cloud Deployment & CI/CD Basics",
              introduction: "Cloud deployment means hosting your application on cloud platforms (Vercel, AWS, Heroku, DigitalOcean) instead of managing your own servers. CI/CD (Continuous Integration / Continuous Deployment) automates testing and deploying code every time you push to Git, catching bugs early and shipping faster.",
              simpleExplanation: "Cloud deployment: Instead of buying a computer to run your website, you rent space on someone else's powerful computers. CI/CD: Instead of manually testing and uploading code, a robot does it every time you push to GitHub.",
              whyItIsUsed: "Cloud platforms handle scaling, security patches, load balancing, and uptime. CI/CD eliminates 'it works on my machine' problems by testing in a clean environment and deploying automatically after tests pass.",
              realWorldAnalogy: "Cloud hosting is like renting an apartment vs building a house. CI/CD is like having a quality inspector who checks every product on the assembly line before it ships.",
              syntax: "# GitHub Actions CI/CD\n# .github/workflows/deploy.yml\nname: Deploy\non: push:\n  branches: [main]\njobs:\n  deploy:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v3\n      - run: npm install\n      - run: npm test\n      - run: npm run build",
              explanation: "CI (Continuous Integration): Automatically run tests on every push/PR. Catches bugs before they reach main branch.\n\nCD (Continuous Deployment): Automatically deploy to production after tests pass. Every merged PR goes live.\n\nDocker basics: Package your app + dependencies into a container that runs identically everywhere.\n- Dockerfile: Instructions to build an image.\n- docker build: Creates image.\n- docker run: Starts container from image.\n\nPlatform options:\n- Vercel/Netlify: Best for frontend/Next.js (auto-deploy from Git).\n- Heroku/Railway: Good for backend APIs.\n- AWS/GCP/Azure: Full control but more complex.\n- DigitalOcean: Simple VPS or managed services.",
              examples: "Vercel deployment: Push to GitHub → Vercel auto-builds and deploys → live in 30 seconds.\nDocker: Build image locally → push to registry → pull and run on any server.",
              codeExamples: "# Dockerfile for Node.js app\nFROM node:18-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --production\nCOPY . .\nEXPOSE 3000\nCMD [\"node\", \"server.js\"]\n\n# Build and run\n# docker build -t myapp .\n# docker run -p 3000:3000 myapp",
              output: "docker build → Successfully built abc123\ndocker run → Server on :3000 (inside container)",
              stepByStep: "1. Choose a hosting platform based on your stack.\n2. Set up CI/CD with GitHub Actions.\n3. Write tests that run in CI.\n4. Configure auto-deploy on main branch.\n5. Set environment variables on the platform.\n6. Monitor logs and errors after deployment.",
              keyConcepts: "- CI: automated testing on every push\n- CD: automated deployment after tests pass\n- Docker: portable containers\n- Platform-as-a-Service: Vercel, Heroku\n- Infrastructure-as-a-Service: AWS, DigitalOcean\n- GitHub Actions: CI/CD workflow automation",
              memoryTrick: "CI catches bugs, CD ships features. Together they turn 'push to Git' into 'live in production'.",
              commonMistakes: "1. No CI — bugs reach production untested.\n2. Deploying without environment variables — app crashes with undefined config.\n3. Building Docker images without .dockerignore — image includes node_modules and is massive.\n4. Not monitoring after deployment — errors go unnoticed.",
              interviewPoints: "Q: What is CI/CD? A: CI automatically tests code on push. CD automatically deploys after tests pass.\nQ: Why use Docker? A: Ensures the app runs identically in development, testing, and production by packaging code + dependencies together.",
              summary: "- Cloud platforms handle infrastructure\n- CI: auto-test every push\n- CD: auto-deploy after tests pass\n- Docker: consistent environments everywhere\n- Choose platform by stack (Vercel for Next.js, etc.)\n- Always set env vars on the platform",
              notes: "Start with Vercel for Next.js apps — it's free for small projects and deploys in seconds.",
              resources: "[GitHub Actions Docs](https://docs.github.com/en/actions)\n[Docker Getting Started](https://docs.docker.com/get-started/)"
            },
            mcqs: [
              { question: "What does CI (Continuous Integration) do?", optionA: "Deploys code to production", optionB: "Automatically runs tests on every code push to catch bugs early", optionC: "Monitors server health", optionD: "Manages database migrations", correctAnswer: "B", explanation: "CI automatically builds and tests code on every push, ensuring bugs are caught before merging.", difficulty: "EASY" },
              { question: "What is the purpose of a Dockerfile?", optionA: "To store documentation", optionB: "To define instructions for building a container image with your app and its dependencies", optionC: "To configure the operating system", optionD: "To manage Git branches", correctAnswer: "B", explanation: "A Dockerfile is a recipe that specifies the base image, copies code, installs dependencies, and defines how to start the app.", difficulty: "MEDIUM" },
              { question: "Why is Docker useful for deployment?", optionA: "It makes code run faster", optionB: "It eliminates 'works on my machine' by packaging app + dependencies in a consistent environment", optionC: "It replaces Git", optionD: "It provides free hosting", correctAnswer: "B", explanation: "Docker containers run identically everywhere — your laptop, CI server, and production — eliminating environment differences.", difficulty: "MEDIUM" }
            ],
            practice: null,
            assignment: null
          }
        ]
      }
    ],
    project: {
      title: "Full Stack Task Manager",
      problemStatement: "Build a complete task management web application with user authentication, CRUD operations, and cloud deployment.",
      objectives: "Apply full-stack skills: semantic HTML, responsive CSS, interactive JavaScript, Node.js API, SQL database, Git workflow, and cloud deployment.",
      requirements: "User registration/login with JWT, task CRUD (create, read, update, delete), task filtering by status, responsive design, deployed to cloud.",
      technologies: "HTML5, CSS (Flexbox/Grid), JavaScript ES6+, Node.js, Express, SQLite/PostgreSQL, Git, Vercel/Railway",
      tasks: "1. Design database schema for users and tasks.\n2. Build Express REST API with auth middleware.\n3. Create responsive frontend with semantic HTML and CSS Grid.\n4. Implement task filtering and sorting.\n5. Deploy to cloud platform.\n6. Write README with setup instructions.",
      expectedOutput: "A deployed full-stack app where users can register, login, manage tasks, and filter by status (todo/in-progress/done).",
      submissionRequirements: "GitHub repository with README. Deployed URL. Clean Git history with feature branches."
    },
    assessment: {
      title: "Full Stack Development Assessment",
      description: "Test your knowledge across frontend, backend, and deployment topics.",
      passingPercentage: 70,
      questions: [
        { question: "Which HTML5 element should contain the primary unique content of a page?", optionA: "<div>", optionB: "<section>", optionC: "<main>", optionD: "<body>", correctAnswer: "C", explanation: "<main> represents the dominant content unique to the page. Only one per page." },
        { question: "What CSS property creates a flex container?", optionA: "flex: 1", optionB: "display: flex", optionC: "position: flex", optionD: "float: flex", correctAnswer: "B", explanation: "display: flex on a container makes its children flex items." },
        { question: "What does async/await do in JavaScript?", optionA: "Creates new threads", optionB: "Makes async code look synchronous by pausing until Promises resolve", optionC: "Speeds up execution", optionD: "Replaces try-catch", correctAnswer: "B", explanation: "await pauses the async function until the Promise settles." },
        { question: "What does Express middleware call to pass control to the next function?", optionA: "return", optionB: "continue", optionC: "next()", optionD: "pass()", correctAnswer: "C", explanation: "next() passes control to the next middleware function in the chain." },
        { question: "What does ACID stand for in database transactions?", optionA: "Add, Create, Insert, Delete", optionB: "Atomicity, Consistency, Isolation, Durability", optionC: "Async, Cache, Index, Data", optionD: "Access, Control, Identity, Deploy", correctAnswer: "B", explanation: "ACID properties guarantee reliable database transactions." },
        { question: "Why should .env files be in .gitignore?", optionA: "They are too large", optionB: "They contain secrets that should not be in version history", optionC: "Git can't read them", optionD: "They cause merge conflicts", correctAnswer: "B", explanation: "Secrets in Git history are permanent and visible to anyone with repo access." }
      ]
    }
  },
{
  name: "Frontend Developer",
  slug: "frontend-developer",
  category: "Software Development",
  description: "Build interactive, accessible, and performant user interfaces with HTML, CSS, JavaScript, and React.",
  difficulty: "MEDIUM",
  estimatedTime: "4 Months",
  skills: "HTML, CSS, JavaScript, React, Testing, Accessibility",
  stages: [
    {
      name: "Stage 1: Web Fundamentals",
      concepts: [
        {
          name: "HTML Structure & Forms",
          slug: "html-forms-validation",
          reqPractice: true,
          reqAssignment: false,
          lesson: {
            title: "HTML Forms & Validation",
            introduction: "HTML forms collect user input using <input>, <select>, <textarea>, and <button> elements. HTML5 added built-in validation attributes (required, pattern, min, max, type='email') that check input before submission without JavaScript.",
            simpleExplanation: "A form is like a paper application — it has fields for name, email, checkboxes for preferences, and a submit button. HTML5 validation is like the clerk checking that you filled out required fields before accepting it.",
            whyItIsUsed: "Forms are the primary way users interact with web apps — login, registration, checkout, search. Built-in validation reduces JavaScript code and provides accessible error messages automatically.",
            realWorldAnalogy: "Like an ATM screen that won't proceed until you enter a valid PIN format — the machine validates input before processing.",
            syntax: "<form action='/submit' method='POST'>\n  <label for='email'>Email:</label>\n  <input type='email' id='email' name='email' required>\n  <input type='text' pattern='[A-Za-z]+' title='Letters only'>\n  <button type='submit'>Send</button>\n</form>",
            explanation: "Input types: text, email (validates @ format), password (masks input), number (min/max/step), date, tel, url, file, checkbox, radio.\n\nValidation attributes:\n- required: Field must be filled\n- pattern='[0-9]{5}': Must match regex (5 digits)\n- minlength/maxlength: Character limits\n- min/max: Numeric range\n- type='email': Must contain @\n\n<label> elements are essential for accessibility — screen readers announce the label when the input is focused. Always use the 'for' attribute matching the input's 'id'.\n\n<fieldset> and <legend> group related inputs (e.g., shipping address fields).",
            examples: "Registration form: name (required, text), email (required, type=email), password (required, minlength=8), age (number, min=13), terms checkbox (required).",
            codeExamples: "<form>\n  <fieldset>\n    <legend>Registration</legend>\n    <label for='name'>Name:</label>\n    <input type='text' id='name' required minlength='2'>\n    <label for='email'>Email:</label>\n    <input type='email' id='email' required>\n    <label for='pw'>Password:</label>\n    <input type='password' id='pw' required minlength='8'>\n    <button type='submit'>Register</button>\n  </fieldset>\n</form>",
            output: "Browser shows 'Please fill out this field' for empty required inputs, 'Please include an @ in the email address' for invalid emails.",
            stepByStep: "1. Wrap inputs in a <form> element.\n2. Add <label> for every input with matching 'for' and 'id'.\n3. Choose appropriate input types (email, number, etc.).\n4. Add validation attributes (required, pattern, min/max).\n5. Group related fields with <fieldset>/<legend>.\n6. Use <button type='submit'> for the submit action.",
            keyConcepts: "- Input types provide built-in validation\n- required, pattern, min, max attributes\n- <label> for accessibility\n- <fieldset>/<legend> for grouping\n- Form submits as key-value pairs\n- method='POST' for sensitive data",
            memoryTrick: "LABEL every input — if a screen reader can't announce it, it's broken for millions of users.",
            commonMistakes: "1. Missing <label> elements — breaks accessibility.\n2. Using placeholder as a label — it disappears when user types.\n3. Using type='text' for emails — misses free validation.\n4. Not using <button type='submit'> — some browsers won't submit the form.",
            interviewPoints: "Q: Difference between GET and POST form methods? A: GET appends data to the URL (visible, bookmarkable, limited length). POST sends data in the request body (hidden, unlimited length, for sensitive data).",
            summary: "- Forms collect user input with various input types\n- HTML5 validation attributes reduce JS code\n- Always use <label> for accessibility\n- Choose input types wisely for free validation\n- Group related fields with <fieldset>",
            notes: "The Constraint Validation API in JavaScript lets you customize validation messages: input.setCustomValidity('message').",
            resources: "[MDN Forms Guide](https://developer.mozilla.org/en-US/docs/Learn/Forms)"
          },
          mcqs: [
            { question: "Which HTML attribute makes a form field mandatory?", optionA: "mandatory", optionB: "required", optionC: "validate", optionD: "necessary", correctAnswer: "B", explanation: "The 'required' attribute prevents form submission if the field is empty.", difficulty: "EASY" },
            { question: "Why should every <input> have a matching <label>?", optionA: "It makes the page load faster", optionB: "Screen readers announce the label so visually impaired users know what to enter", optionC: "It's required by JavaScript", optionD: "It adds styling", correctAnswer: "B", explanation: "Labels provide accessible names for form controls. Without them, screen reader users don't know what each field is for.", difficulty: "MEDIUM" },
            { question: "What does <input type='email'> validate?", optionA: "That the email exists", optionB: "That the value contains an @ symbol and basic email format", optionC: "That the email is not spam", optionD: "Nothing — it's the same as type='text'", correctAnswer: "B", explanation: "type='email' checks for basic email format (contains @) but does NOT verify the email address actually exists.", difficulty: "MEDIUM" }
          ],
          practice: { title: "Build a Registration Form", description: "Create an HTML form with name, email, password, age, and a terms checkbox. Use appropriate input types and validation attributes.", difficulty: "EASY", topic: "HTML Forms", input: "Form requirements specification", output: "Valid HTML form with built-in validation", examples: "<input type='email' required>", expectedBehavior: "Browser validates all fields before submission", constraints: "Use only HTML — no JavaScript validation", sourceType: "NATIVE", isLeetCode: false },
          assignment: null
        },
        {
          name: "CSS Box Model & Specificity",
          slug: "css-box-model-specificity",
          reqPractice: false,
          reqAssignment: false,
          lesson: {
            title: "CSS Box Model & Specificity",
            introduction: "Every HTML element is a rectangular box with four layers: content (the text/image), padding (space inside the border), border (the edge), and margin (space outside the border). CSS specificity determines which styles win when multiple rules target the same element.",
            simpleExplanation: "The box model is like a picture frame: the picture is content, the matting is padding, the frame is the border, and the wall space around it is the margin. Specificity is like a ranking system — inline styles beat IDs beat classes beat elements.",
            whyItIsUsed: "Understanding the box model prevents layout bugs ('why is my div wider than I set it?'). Understanding specificity prevents style conflicts ('why isn't my CSS applying?').",
            realWorldAnalogy: "Specificity is like a court system: a Supreme Court ruling (inline style) overrides an Appeals Court ruling (ID) which overrides a District Court (class) which overrides local law (element).",
            syntax: ".box {\n  width: 200px;\n  padding: 20px;\n  border: 2px solid black;\n  margin: 10px;\n  box-sizing: border-box; /* width includes padding+border */\n}",
            explanation: "Box Model layers (inside out): content → padding → border → margin.\n\nDefault (content-box): width/height apply to content only. Total width = width + padding-left + padding-right + border-left + border-right. A 200px-wide box with 20px padding is actually 240px.\n\nborder-box: width/height include padding and border. A 200px-wide box with 20px padding is exactly 200px. Use * { box-sizing: border-box; } globally.\n\nSpecificity scoring: inline style=1000, #id=100, .class/[attr]/:pseudo-class=10, element/::pseudo-element=1. Higher score wins. !important overrides everything (avoid it).\n\nCascade order (for equal specificity): later rule wins.",
            examples: "Why a div is wider than expected: width:200px + padding:20px + border:2px = 244px total. Fix: add box-sizing: border-box.\n\nWhy .btn doesn't override #nav .btn: #nav .btn has specificity 110, .btn has 10. ID selector wins.",
            codeExamples: "/* Always use border-box globally */\n*, *::before, *::after {\n  box-sizing: border-box;\n}\n\n/* Specificity: element(1) < class(10) < id(100) */\np { color: blue; }          /* specificity: 1 */\n.text { color: green; }      /* specificity: 10 — wins */\n#intro { color: red; }       /* specificity: 100 — wins over both */",
            output: "An element with both class='text' and id='intro' will be red (highest specificity).",
            stepByStep: "1. Set * { box-sizing: border-box; } in your CSS reset.\n2. Use padding for internal spacing, margin for external.\n3. Margin collapse: adjacent vertical margins merge (take the larger).\n4. For specificity conflicts, use more specific selectors — avoid !important.\n5. Use DevTools (F12 → Elements → Computed) to inspect the box model.",
            keyConcepts: "- Box model: content + padding + border + margin\n- box-sizing: border-box includes padding/border in width\n- Specificity: inline(1000) > #id(100) > .class(10) > element(1)\n- Later rules win at equal specificity\n- Margin collapse on vertical adjacent elements\n- !important overrides all (last resort)",
            memoryTrick: "Box model order: 'Content People Buy More' — Content, Padding, Border, Margin (inside to outside).",
            commonMistakes: "1. Not using border-box — elements are wider than expected.\n2. Using !important to fix specificity issues — creates unmaintainable CSS.\n3. Forgetting margin collapse — two 20px margins don't create 40px gap, they create 20px.\n4. Over-qualifying selectors: div.container#main is unnecessarily specific.",
            interviewPoints: "Q: What is box-sizing: border-box? A: It makes width/height include padding and border, so a 200px element is exactly 200px.\nQ: How is specificity calculated? A: Count inline styles, IDs, classes, and elements. Compare as a 4-digit number.",
            summary: "- Every element is a box: content → padding → border → margin\n- Use border-box to prevent sizing surprises\n- Specificity determines which rule wins\n- Avoid !important — fix the specificity instead\n- Vertical margins collapse",
            notes: "Use browser DevTools (F12) to visually inspect the box model of any element.",
            resources: "[MDN Box Model](https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/The_box_model)"
          },
          mcqs: [
            { question: "What does box-sizing: border-box do?", optionA: "Removes the border", optionB: "Includes padding and border in the element's width/height", optionC: "Adds a box shadow", optionD: "Sets the box to display: block", correctAnswer: "B", explanation: "border-box makes width include padding and border, so a 200px element is exactly 200px total.", difficulty: "EASY" },
            { question: "Which selector has the highest specificity?", optionA: ".nav .link", optionB: "#header a", optionC: "nav ul li a", optionD: "a:hover", correctAnswer: "B", explanation: "#header a = 101 (1 ID + 1 element). .nav .link = 20. nav ul li a = 4. a:hover = 11.", difficulty: "HARD" },
            { question: "What is margin collapse?", optionA: "Margins disappear on mobile", optionB: "Adjacent vertical margins merge into one (the larger value wins)", optionC: "Margins cause layout overflow", optionD: "Margins are ignored in flexbox", correctAnswer: "B", explanation: "When two vertical margins touch, they collapse into one margin equal to the larger value, not the sum.", difficulty: "MEDIUM" }
          ],
          practice: null,
          assignment: null
        },
        {
          name: "DOM Manipulation & Events",
          slug: "dom-manipulation-events",
          reqPractice: true,
          reqAssignment: false,
          lesson: {
            title: "DOM Manipulation & Event Handling",
            introduction: "The DOM (Document Object Model) is a tree-like representation of an HTML page that JavaScript can read and modify. DOM manipulation lets you dynamically add, remove, or change elements and content. Event handling lets you respond to user actions like clicks, key presses, and form submissions.",
            simpleExplanation: "The DOM is like a family tree of your HTML page. JavaScript can visit any member (element), change their appearance (style), give them new content (textContent), add new family members (appendChild), or listen for actions (addEventListener).",
            whyItIsUsed: "DOM manipulation is how JavaScript makes web pages interactive — showing/hiding elements, updating content without page reload, building dynamic lists, and responding to user input in real-time.",
            realWorldAnalogy: "The DOM is like a puppet theater. HTML creates the puppets (elements). JavaScript is the puppeteer who moves them around, changes their costumes (styles), and makes them react when the audience claps (events).",
            syntax: "// Select\nconst el = document.querySelector('.myClass');\nconst els = document.querySelectorAll('li');\n// Modify\nel.textContent = 'New text';\nel.style.color = 'red';\nel.classList.add('active');\n// Events\nel.addEventListener('click', (e) => { ... });",
            explanation: "Selecting elements:\n- document.querySelector(css) — first match\n- document.querySelectorAll(css) — all matches (NodeList)\n- document.getElementById(id) — by ID\n\nModifying elements:\n- textContent: set/get text\n- innerHTML: set/get HTML (careful: XSS risk)\n- classList.add/remove/toggle: manage CSS classes\n- style.property: inline styles\n- setAttribute/getAttribute: HTML attributes\n\nCreating elements:\n- document.createElement('div')\n- parent.appendChild(child)\n- parent.removeChild(child)\n\nEvent handling:\n- addEventListener('event', handler) — click, input, submit, keydown, etc.\n- Event object: e.target (element clicked), e.preventDefault() (stop form submit/link navigation)\n- Event delegation: listen on parent, check e.target — efficient for dynamic lists\n- Event bubbling: events travel up from target to ancestors",
            examples: "Todo list: User types text, clicks Add → createElement('li'), set textContent, appendChild to <ul>. Click on item → toggle 'completed' class.",
            codeExamples: "// Event delegation for a dynamic list\nconst list = document.querySelector('#todo-list');\nlist.addEventListener('click', (e) => {\n  if (e.target.tagName === 'LI') {\n    e.target.classList.toggle('completed');\n  }\n});\n\n// Add new item\nfunction addItem(text) {\n  const li = document.createElement('li');\n  li.textContent = text;\n  list.appendChild(li);\n}",
            output: "Clicking an <li> toggles the 'completed' CSS class. addItem('Buy groceries') appends a new <li> to the list.",
            stepByStep: "1. Select the element with querySelector.\n2. Attach event listener with addEventListener.\n3. In the handler, modify elements via classList/textContent/style.\n4. For dynamic content, use createElement + appendChild.\n5. Use event delegation for lists — one listener on the parent.\n6. Use e.preventDefault() to stop default browser behavior.",
            keyConcepts: "- querySelector/querySelectorAll for selection\n- textContent for safe text, innerHTML for HTML\n- classList.add/remove/toggle for CSS classes\n- addEventListener for event handling\n- Event delegation: listen on parent\n- e.preventDefault() stops default behavior",
            memoryTrick: "DOM workflow: Select → Listen → Modify. SLM — like a SIM card that connects your JS to the page.",
            commonMistakes: "1. Using innerHTML with user input — creates XSS vulnerabilities. Use textContent instead.\n2. Adding listeners inside loops without event delegation — wastes memory.\n3. Forgetting e.preventDefault() on form submit — page refreshes and loses state.\n4. Querying elements before DOM is loaded — put script at bottom or use DOMContentLoaded.",
            interviewPoints: "Q: What is event delegation? A: Attaching one event listener to a parent element instead of individual children. Uses e.target to identify which child was clicked.\nQ: What is event bubbling? A: Events propagate from the target element up through its ancestors. That's why delegation works.",
            summary: "- DOM is the tree representation of HTML\n- querySelector selects elements by CSS selector\n- addEventListener responds to user actions\n- Event delegation: one listener on parent for all children\n- e.preventDefault() stops form submission/link navigation\n- Use textContent, not innerHTML, for user data",
            notes: "Modern frameworks (React, Vue) abstract away DOM manipulation, but understanding it is essential for debugging and interviews.",
            resources: "[MDN DOM Introduction](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction)"
          },
          mcqs: [
            { question: "What does document.querySelector('.btn') return?", optionA: "All elements with class 'btn'", optionB: "The first element matching the CSS selector '.btn'", optionC: "An error if multiple matches exist", optionD: "A new element with class 'btn'", correctAnswer: "B", explanation: "querySelector returns the first match. Use querySelectorAll to get all matches.", difficulty: "EASY" },
            { question: "What is event delegation?", optionA: "Removing event listeners", optionB: "Attaching one listener to a parent that handles events for all children via e.target", optionC: "Delegating events to a web worker", optionD: "Stopping event propagation", correctAnswer: "B", explanation: "Instead of adding listeners to every <li>, add one to the <ul> and use e.target to identify which <li> was clicked.", difficulty: "MEDIUM" },
            { question: "Why is innerHTML dangerous with user input?", optionA: "It's slower than textContent", optionB: "User input containing <script> tags gets executed (XSS attack)", optionC: "It removes all child elements", optionD: "It causes memory leaks", correctAnswer: "B", explanation: "innerHTML parses HTML. Malicious input like <script>stealCookies()</script> would execute. Use textContent for safe text insertion.", difficulty: "HARD" }
          ],
          practice: { title: "Dynamic Todo List", description: "Build a todo list where users can add items, mark them complete (toggle class), and delete items. Use DOM manipulation and event delegation.", difficulty: "MEDIUM", topic: "DOM", input: "User types task text and clicks Add", output: "New <li> appears in the list with toggle and delete functionality", examples: "Click on item → toggles 'completed' class, click X → removes item", expectedBehavior: "Dynamic list with add, toggle, and delete", constraints: "Use event delegation — one listener on <ul>", sourceType: "NATIVE", isLeetCode: false },
          assignment: null
        }
      ]
    },
    {
      name: "Stage 2: React Development",
      concepts: [
        {
          name: "React Hooks: useState & useEffect",
          slug: "react-hooks-state-effect",
          reqPractice: true,
          reqAssignment: false,
          lesson: {
            title: "React Hooks: useState & useEffect",
            introduction: "Hooks let you use state and lifecycle features in functional components. useState manages component state (data that changes over time). useEffect handles side effects — data fetching, subscriptions, DOM updates — that happen after render.",
            simpleExplanation: "useState is like a whiteboard in a room — you write a value, and when you erase and rewrite it (setState), everyone in the room (the component) sees the update. useEffect is like an automatic task that runs after the room is set up — 'after painting the room, hang the pictures'.",
            whyItIsUsed: "Before Hooks (React 16.8), you needed class components for state. Hooks make components simpler, shorter, and easier to test. useState replaces this.state, useEffect replaces componentDidMount/componentDidUpdate/componentWillUnmount.",
            realWorldAnalogy: "useState: A scoreboard that re-renders the display when the score changes. useEffect: The cleanup crew that sweeps the floor after every game (side effect after render).",
            syntax: "const [count, setCount] = useState(0);\n\nuseEffect(() => {\n  document.title = `Count: ${count}`;\n  return () => { /* cleanup */ };\n}, [count]); // dependency array",
            explanation: "useState:\n- const [value, setValue] = useState(initialValue)\n- setValue(newValue) triggers re-render\n- setValue(prev => prev + 1) for updates based on previous state\n- State is immutable — always create new objects/arrays, never mutate\n\nuseEffect:\n- Runs after every render by default\n- Dependency array controls when it runs:\n  - [] empty: runs once on mount only\n  - [count]: runs when count changes\n  - no array: runs after every render (usually a bug)\n- Cleanup function (return) runs before next effect or on unmount\n- Used for: API calls, event listeners, timers, subscriptions\n\nStale closure trap: If useEffect references state but doesn't include it in dependencies, it captures the old value. Always include all referenced state in the dependency array.",
            examples: "Fetching data on mount:\nuseEffect(() => {\n  fetch('/api/users').then(r => r.json()).then(setUsers);\n}, []); // [] = only on mount\n\nTimer with cleanup:\nuseEffect(() => {\n  const id = setInterval(() => tick(), 1000);\n  return () => clearInterval(id); // cleanup on unmount\n}, []);",
            codeExamples: "function Counter() {\n  const [count, setCount] = useState(0);\n  \n  useEffect(() => {\n    document.title = `Clicked ${count} times`;\n  }, [count]);\n  \n  return (\n    <div>\n      <p>Count: {count}</p>\n      <button onClick={() => setCount(c => c + 1)}>+1</button>\n    </div>\n  );\n}",
            output: "Renders a counter. Clicking +1 increments count and updates the page title.",
            stepByStep: "1. Import useState and useEffect from 'react'.\n2. Declare state: const [state, setState] = useState(initial).\n3. Update state in event handlers: setState(newValue).\n4. Put side effects in useEffect with proper dependencies.\n5. Return a cleanup function if needed (timers, listeners).\n6. Never call hooks inside loops, conditions, or nested functions.",
            keyConcepts: "- useState: [value, setter] = useState(initial)\n- useEffect: side effects after render\n- Dependency array controls re-execution\n- Cleanup function prevents memory leaks\n- State updates are asynchronous\n- Never mutate state directly",
            memoryTrick: "useEffect dependency array: Empty [] = mount once. [dep] = when dep changes. None = every render (danger!).",
            commonMistakes: "1. Missing dependency in useEffect — causes stale closures (reading old state).\n2. Mutating state directly: state.push(item) instead of setState([...state, item]).\n3. Infinite loop: useEffect(() => { setState(...) }) without dependencies.\n4. Forgetting cleanup for timers/listeners — memory leaks.",
            interviewPoints: "Q: Why can't you call hooks conditionally? A: React tracks hooks by call order. Conditional calls change the order between renders, breaking state tracking.\nQ: What does the useEffect cleanup function do? A: It runs before the next effect execution and on unmount — used to clear timers, unsubscribe, cancel requests.",
            summary: "- useState manages reactive data in components\n- useEffect handles side effects after render\n- Dependency array controls when effects run\n- Always include referenced state in dependencies\n- Cleanup function prevents memory leaks\n- Rules of Hooks: only at top level, only in components",
            notes: "Use the React DevTools browser extension to inspect state and effects.",
            resources: "[React Hooks Docs](https://react.dev/reference/react/hooks)"
          },
          mcqs: [
            { question: "What does useState return?", optionA: "A single value", optionB: "An array with [currentValue, setterFunction]", optionC: "An object with {state, dispatch}", optionD: "A promise", correctAnswer: "B", explanation: "useState returns a pair: the current state value and a function to update it, typically destructured as [value, setValue].", difficulty: "EASY" },
            { question: "When does useEffect with an empty dependency array [] run?", optionA: "After every render", optionB: "Only once after the initial render (mount)", optionC: "Never", optionD: "Before the component renders", correctAnswer: "B", explanation: "An empty dependency array means 'no dependencies changed', so the effect runs only on mount.", difficulty: "MEDIUM" },
            { question: "Why does useEffect(() => { setCount(count + 1) }) cause an infinite loop?", optionA: "setCount is broken", optionB: "Without a dependency array, it runs after every render, and setState triggers a re-render, creating an endless cycle", optionC: "count is undefined", optionD: "useEffect can't update state", correctAnswer: "B", explanation: "No dependency array = run after every render. setState causes re-render. Re-render triggers effect. Effect calls setState. Infinite loop.", difficulty: "HARD" }
          ],
          practice: { title: "React Data Fetcher", description: "Build a component that fetches users from an API on mount, displays a loading state, handles errors, and renders the user list.", difficulty: "MEDIUM", topic: "React Hooks", input: "API endpoint /api/users", output: "Loading... → user list or error message", examples: "useEffect + fetch + useState for data/loading/error", expectedBehavior: "Fetches data on mount, shows loading, then results", constraints: "Use useState and useEffect only", sourceType: "NATIVE", isLeetCode: false },
          assignment: null
        },
        {
          name: "Component Lifecycle & Memoization",
          slug: "component-lifecycle-memo",
          reqPractice: false,
          reqAssignment: false,
          lesson: {
            title: "Component Lifecycle & Performance",
            introduction: "React components go through mounting (added to DOM), updating (state/props change), and unmounting (removed from DOM). Understanding this lifecycle helps you optimize performance with React.memo, useMemo, and useCallback — tools that prevent unnecessary re-renders and expensive recalculations.",
            simpleExplanation: "Every time state changes, React re-renders the component and all its children. React.memo is like a bouncer — it only lets a child component re-render if its props actually changed. useMemo caches expensive calculations so they're not repeated unnecessarily.",
            whyItIsUsed: "In large apps, unnecessary re-renders cause lag. If a parent re-renders but a child's props haven't changed, React.memo skips re-rendering that child. useMemo avoids recalculating expensive values (sorting, filtering large lists) on every render.",
            realWorldAnalogy: "React.memo is like a restaurant that only recooks a dish if the order changed. If you reorder the same thing, they serve the cached version instead of cooking from scratch.",
            syntax: "const MemoChild = React.memo(function Child({ name }) {\n  return <p>{name}</p>;\n});\n\nconst sorted = useMemo(() => items.sort(), [items]);\nconst handleClick = useCallback(() => setCount(c => c+1), []);",
            explanation: "React.memo: Wraps a component. Compares previous props with new props (shallow comparison). Only re-renders if props changed.\n\nuseMemo: Caches a computed value. useMemo(() => expensiveCalc(data), [data]) only recalculates when 'data' changes.\n\nuseCallback: Caches a function reference. useCallback(fn, [deps]) returns the same function object between renders. Needed when passing callbacks to memoized children (otherwise a new function reference = new prop = re-render).\n\nWhen to use:\n- React.memo: Child components that render often with same props\n- useMemo: Expensive calculations (sorting, filtering, computing)\n- useCallback: Functions passed to React.memo children\n\nDon't overuse: Memoization has overhead. Only optimize when you measure a performance problem.",
            examples: "A search results list with 1000 items. Parent re-renders on every keystroke. Without React.memo, all 1000 item components re-render. With React.memo, only items whose props changed re-render.",
            codeExamples: "function SearchResults({ query, items }) {\n  // Only recalculates when items or query change\n  const filtered = useMemo(\n    () => items.filter(i => i.name.includes(query)),\n    [items, query]\n  );\n  return filtered.map(i => <Item key={i.id} item={i} />);\n}\n\nconst Item = React.memo(({ item }) => {\n  return <div>{item.name}</div>;\n});",
            output: "Typing in search box: only matching items re-render. Non-matching items are skipped by React.memo.",
            stepByStep: "1. Identify slow re-renders with React DevTools Profiler.\n2. Wrap pure child components in React.memo.\n3. Use useMemo for expensive derived data.\n4. Use useCallback for functions passed to memo children.\n5. Measure again to confirm improvement.\n6. Don't premature-optimize — measure first.",
            keyConcepts: "- Mount → Update → Unmount lifecycle\n- React.memo: skip re-render if props unchanged\n- useMemo: cache computed values\n- useCallback: cache function references\n- Shallow comparison for props\n- Measure before optimizing",
            memoryTrick: "Memo = Memory. React.memo remembers the last render. useMemo remembers the last calculation.",
            commonMistakes: "1. Wrapping every component in React.memo — adds overhead without benefit.\n2. Using useMemo for simple calculations (a + b) — the memoization cost exceeds the calculation cost.\n3. Forgetting useCallback when passing functions to memoized children — new function = new prop = re-render anyway.\n4. Mutating objects/arrays — shallow comparison won't detect changes inside.",
            interviewPoints: "Q: When should you use React.memo? A: When a child component re-renders frequently with the same props, especially if rendering is expensive.\nQ: Difference between useMemo and useCallback? A: useMemo caches a value, useCallback caches a function. useCallback(fn, deps) is equivalent to useMemo(() => fn, deps).",
            summary: "- Components: mount → update → unmount\n- React.memo: skip re-render for unchanged props\n- useMemo: cache expensive computations\n- useCallback: cache function references\n- Only optimize measured performance problems\n- Shallow comparison — don't mutate state",
            notes: "Use React DevTools Profiler to identify which components re-render unnecessarily.",
            resources: "[React Performance](https://react.dev/reference/react/memo)"
          },
          mcqs: [
            { question: "What does React.memo do?", optionA: "Stores component state", optionB: "Prevents re-rendering a component if its props haven't changed", optionC: "Memoizes API calls", optionD: "Creates a ref to the DOM element", correctAnswer: "B", explanation: "React.memo performs a shallow comparison of props and skips re-rendering if they're the same.", difficulty: "EASY" },
            { question: "When should you use useMemo?", optionA: "For every calculation", optionB: "When a calculation is expensive and its inputs don't change on every render", optionC: "To replace useState", optionD: "For API calls", correctAnswer: "B", explanation: "useMemo caches a computed value, only recalculating when dependencies change. Use it for expensive operations like sorting large arrays.", difficulty: "MEDIUM" },
            { question: "Why is useCallback needed when passing functions to React.memo children?", optionA: "It makes the function faster", optionB: "Without it, a new function object is created each render, which is a new prop, causing the memo child to re-render", optionC: "It prevents errors", optionD: "It's required by React", correctAnswer: "B", explanation: "JavaScript creates a new function object on each render. React.memo sees a 'new' prop and re-renders. useCallback returns the same function reference.", difficulty: "HARD" }
          ],
          practice: null,
          assignment: null
        },
        {
          name: "Context API & State Management",
          slug: "context-api-state",
          reqPractice: false,
          reqAssignment: false,
          lesson: {
            title: "Context API for Global State",
            introduction: "React Context provides a way to pass data through the component tree without prop drilling (passing props through many intermediate components). It's built into React — no external library needed. Use it for theme, authentication, language, and other data needed by many components.",
            simpleExplanation: "Without Context, passing data from a grandparent to a grandchild requires threading props through the parent (who doesn't even use it). Context is like a radio broadcast — any component can tune in without the signal passing through intermediaries.",
            whyItIsUsed: "Prop drilling makes code messy and hard to maintain. If 5 intermediate components pass a 'user' prop they don't use, changing the prop type requires editing all 5. Context eliminates this — consumers get data directly from the provider.",
            realWorldAnalogy: "Prop drilling: Passing a note from student to student across 10 desks to reach the person in the back. Context: Writing it on the classroom whiteboard — anyone who needs it can read it directly.",
            syntax: "// Create\nconst ThemeContext = createContext('light');\n// Provide\n<ThemeContext.Provider value='dark'>\n  <App />\n</ThemeContext.Provider>\n// Consume\nconst theme = useContext(ThemeContext);",
            explanation: "Three steps:\n1. createContext(defaultValue) — creates a context object.\n2. <Context.Provider value={data}> — wraps the tree that needs access. All descendants can consume it.\n3. useContext(Context) — reads the current value from the nearest Provider above.\n\nWhen the Provider's value changes, ALL consumers re-render. This is why Context isn't ideal for frequently changing state (like mouse position). For that, use state management libraries (Redux, Zustand).\n\nPattern: Create a custom hook for cleaner consumption:\nconst useTheme = () => useContext(ThemeContext);\n\nWhen to use Context vs Redux:\n- Context: theme, auth, language, small global state\n- Redux/Zustand: complex state with many actions, frequently changing data, middleware needs",
            examples: "Auth context: Provider wraps the app with {user, login, logout}. Any component (Navbar, Profile, Settings) can useContext(AuthContext) to get the current user.",
            codeExamples: "// AuthContext.js\nconst AuthContext = createContext(null);\n\nexport function AuthProvider({ children }) {\n  const [user, setUser] = useState(null);\n  const login = (userData) => setUser(userData);\n  const logout = () => setUser(null);\n  return (\n    <AuthContext.Provider value={{ user, login, logout }}>\n      {children}\n    </AuthContext.Provider>\n  );\n}\n\nexport const useAuth = () => useContext(AuthContext);\n\n// Any component\nfunction Navbar() {\n  const { user, logout } = useAuth();\n  return user ? <button onClick={logout}>Logout</button> : <a href='/login'>Login</a>;\n}",
            output: "Navbar shows 'Logout' button when user is logged in, 'Login' link when not.",
            stepByStep: "1. Create context with createContext.\n2. Create a Provider component with state.\n3. Wrap your app (or a subtree) with the Provider.\n4. Create a custom useX hook for convenient consumption.\n5. Call useX() in any descendant component.\n6. Don't use Context for high-frequency updates.",
            keyConcepts: "- createContext creates the context object\n- Provider wraps the tree and supplies the value\n- useContext reads the nearest Provider's value\n- All consumers re-render when Provider value changes\n- Custom hooks (useAuth, useTheme) for clean API\n- Not ideal for frequently changing state",
            memoryTrick: "Context = Create → Provide → Consume. CPC — like 'Cost Per Click' but for React data flow.",
            commonMistakes: "1. Using Context for everything — causes unnecessary re-renders across the app.\n2. Not memoizing the Provider value object — new object = all consumers re-render:\n   value={{ user, login }} creates a new object every render. Fix: useMemo.\n3. Forgetting to wrap the app with Provider — useContext returns the default value.\n4. Deeply nested Providers — consider combining into a single AppProvider.",
            interviewPoints: "Q: When would you use Context vs Redux? A: Context for low-frequency global data (theme, auth). Redux for complex, frequently changing state with middleware needs.\nQ: What is prop drilling? A: Passing props through many intermediate components that don't use them, just to reach a deeply nested component.",
            summary: "- Context eliminates prop drilling\n- Three steps: create, provide, consume\n- useContext reads from nearest Provider\n- All consumers re-render on value change\n- Custom hooks wrap useContext for clean API\n- Use Redux/Zustand for complex, high-frequency state",
            notes: "React 19 introduced 'use(Context)' as an alternative to useContext, but useContext remains the standard.",
            resources: "[React Context Docs](https://react.dev/reference/react/createContext)"
          },
          mcqs: [
            { question: "What problem does React Context solve?", optionA: "Slow rendering", optionB: "Prop drilling — passing props through many intermediate components", optionC: "Server-side rendering", optionD: "CSS styling", correctAnswer: "B", explanation: "Context provides data directly to any descendant component without threading props through the entire tree.", difficulty: "EASY" },
            { question: "What happens when a Context Provider's value changes?", optionA: "Nothing until you call forceUpdate", optionB: "All components consuming that context re-render", optionC: "Only the Provider re-renders", optionD: "The page reloads", correctAnswer: "B", explanation: "Every component calling useContext for that context will re-render when the Provider's value changes.", difficulty: "MEDIUM" },
            { question: "Why should you memoize the value passed to a Context Provider?", optionA: "It's required by React", optionB: "Without memoization, a new object is created each render, causing all consumers to re-render unnecessarily", optionC: "It makes the context faster", optionD: "It prevents prop drilling", correctAnswer: "B", explanation: "value={{ a, b }} creates a new object reference every render. Even if a and b haven't changed, consumers see a 'new' value and re-render. Wrap in useMemo.", difficulty: "HARD" }
          ],
          practice: null,
          assignment: null
        }
      ]
    },
    {
      name: "Stage 3: Advanced Frontend",
      concepts: [
        {
          name: "Web Performance Optimization",
          slug: "web-performance",
          reqPractice: false,
          reqAssignment: false,
          lesson: {
            title: "Web Performance Optimization",
            introduction: "Web performance directly impacts user experience and business metrics. A 1-second delay in page load can reduce conversions by 7%. Key techniques include code splitting, lazy loading, image optimization, and minimizing render-blocking resources.",
            simpleExplanation: "Performance optimization is like packing for a trip. Instead of bringing your entire wardrobe (loading everything upfront), you pack only what you need for day one (code splitting) and have the rest shipped later (lazy loading).",
            whyItIsUsed: "Google uses page speed as a ranking factor. Users abandon sites that take more than 3 seconds to load. Performance optimization reduces bundle size, speeds up rendering, and improves Core Web Vitals scores.",
            realWorldAnalogy: "Like a restaurant that prepares appetizers immediately while the main course cooks. Users see content fast (above-the-fold), and the rest loads in the background.",
            syntax: "// Code splitting with React.lazy\nconst Dashboard = React.lazy(() => import('./Dashboard'));\n\n// Wrap in Suspense\n<Suspense fallback={<Loading />}>\n  <Dashboard />\n</Suspense>",
            explanation: "Code splitting: Instead of one giant bundle.js, split code into smaller chunks loaded on demand. React.lazy + dynamic import() loads components only when rendered.\n\nLazy loading images: <img loading='lazy'> defers loading images below the viewport until the user scrolls near them.\n\nMemoization: React.memo, useMemo, useCallback prevent unnecessary re-renders (covered in previous lesson).\n\nBundle analysis: Use webpack-bundle-analyzer to visualize what's in your bundle and identify large dependencies.\n\nCore Web Vitals:\n- LCP (Largest Contentful Paint): Main content visible < 2.5s\n- FID (First Input Delay): Interactive < 100ms\n- CLS (Cumulative Layout Shift): Visual stability < 0.1",
            examples: "Before optimization: Single 2MB bundle loads everything. After: 200KB initial + lazy-loaded routes. Dashboard loads 500KB only when user navigates to /dashboard.",
            codeExamples: "// Route-based code splitting\nimport { lazy, Suspense } from 'react';\nconst Home = lazy(() => import('./pages/Home'));\nconst Dashboard = lazy(() => import('./pages/Dashboard'));\n\nfunction App() {\n  return (\n    <Suspense fallback={<div>Loading...</div>}>\n      <Routes>\n        <Route path='/' element={<Home />} />\n        <Route path='/dashboard' element={<Dashboard />} />\n      </Routes>\n    </Suspense>\n  );\n}",
            output: "Home page loads instantly (small bundle). Dashboard code only downloads when user navigates to /dashboard.",
            stepByStep: "1. Measure current performance with Lighthouse (Chrome DevTools).\n2. Analyze bundle with webpack-bundle-analyzer.\n3. Code-split routes with React.lazy.\n4. Add loading='lazy' to below-fold images.\n5. Optimize images (WebP format, proper sizing).\n6. Remove unused dependencies.\n7. Re-measure and compare.",
            keyConcepts: "- Code splitting: smaller chunks loaded on demand\n- React.lazy + Suspense for component-level splitting\n- Image lazy loading with loading='lazy'\n- Core Web Vitals: LCP, FID, CLS\n- Bundle analysis to find bloat\n- Measure before and after optimization",
            memoryTrick: "LCP-FID-CLS: Look (visual), Feel (interactive), Calm (stable). The three pillars of web performance.",
            commonMistakes: "1. Lazy loading above-the-fold content — makes the page appear slower.\n2. Over-splitting — too many tiny chunks means too many HTTP requests.\n3. Not measuring before optimizing — you might optimize the wrong thing.\n4. Large node_modules: importing all of lodash for one function (use lodash/debounce instead).",
            interviewPoints: "Q: What is code splitting? A: Breaking the JavaScript bundle into smaller chunks loaded on demand, reducing initial load time.\nQ: What are Core Web Vitals? A: Google's metrics for user experience: LCP (loading), FID (interactivity), CLS (visual stability).",
            summary: "- Code splitting reduces initial bundle size\n- React.lazy loads components on demand\n- Lazy load images below the fold\n- Measure with Lighthouse before optimizing\n- Core Web Vitals: LCP < 2.5s, FID < 100ms, CLS < 0.1\n- Analyze bundles to find unnecessary dependencies",
            notes: "Next.js automatically code-splits by page route. Manually split heavy components within pages.",
            resources: "[Web.dev Performance](https://web.dev/performance/)"
          },
          mcqs: [
            { question: "What does React.lazy() do?", optionA: "Makes components render slower", optionB: "Loads a component's code only when it's rendered (code splitting)", optionC: "Caches component state", optionD: "Creates a loading spinner", correctAnswer: "B", explanation: "React.lazy with dynamic import() splits the component into a separate chunk that's only downloaded when needed.", difficulty: "EASY" },
            { question: "What is LCP (Largest Contentful Paint)?", optionA: "Time to download all images", optionB: "Time until the largest visible content element is rendered", optionC: "Total page load time", optionD: "Time to first byte", correctAnswer: "B", explanation: "LCP measures when the main content (hero image, heading) becomes visible. Target: under 2.5 seconds.", difficulty: "MEDIUM" },
            { question: "What does <img loading='lazy'> do?", optionA: "Reduces image quality", optionB: "Defers loading the image until it's near the viewport (user scrolls close)", optionC: "Loads the image in a web worker", optionD: "Compresses the image", correctAnswer: "B", explanation: "Native lazy loading tells the browser to postpone downloading images that aren't visible yet, saving bandwidth and speeding up initial load.", difficulty: "MEDIUM" }
          ],
          practice: null,
          assignment: null
        },
        {
          name: "Testing with Jest & RTL",
          slug: "testing-jest-rtl",
          reqPractice: false,
          reqAssignment: false,
          lesson: {
            title: "Testing with Jest & React Testing Library",
            introduction: "Jest is JavaScript's most popular test runner — it finds test files, runs them, and reports results. React Testing Library (RTL) tests components from the user's perspective: rendering them, finding elements by role/text (not implementation details), and simulating interactions.",
            simpleExplanation: "Jest is the exam proctor who runs the test and checks answers. RTL is the approach: test what the user sees and does (click buttons, read text) rather than internal code details (state variables, function names).",
            whyItIsUsed: "Tests prevent regressions — changes that accidentally break existing features. RTL's philosophy ('test behavior, not implementation') means tests don't break when you refactor internal code, only when actual behavior changes.",
            realWorldAnalogy: "Testing a car: RTL approach tests 'does the car start when I turn the key and accelerate when I press the gas?' — not 'is cylinder 3 firing at 2000 RPM?' Implementation-free tests survive engine rebuilds.",
            syntax: "import { render, screen, fireEvent } from '@testing-library/react';\n\ntest('increments counter', () => {\n  render(<Counter />);\n  fireEvent.click(screen.getByRole('button', { name: /increment/i }));\n  expect(screen.getByText('Count: 1')).toBeInTheDocument();\n});",
            explanation: "Jest basics:\n- test('description', () => { ... }) or it('description', () => { ... })\n- expect(value).toBe(expected) — strict equality\n- expect(value).toEqual(expected) — deep equality for objects\n- describe('group', () => { ... }) — groups related tests\n- beforeEach(() => { ... }) — setup before each test\n\nRTL queries (in priority order):\n1. getByRole — accessible role (button, heading, textbox)\n2. getByLabelText — form inputs by label\n3. getByText — visible text\n4. getByTestId — last resort, data-testid attribute\n\nSimulating interaction:\n- fireEvent.click(element)\n- fireEvent.change(input, { target: { value: 'text' } })\n- userEvent.type(input, 'text') — more realistic (from @testing-library/user-event)\n\nAsync: findByText returns a Promise that resolves when element appears (for data fetching).",
            examples: "Testing a login form: render LoginForm, type email/password with fireEvent.change, click submit, assert success message appears.",
            codeExamples: "import { render, screen, fireEvent } from '@testing-library/react';\nimport Counter from './Counter';\n\ndescribe('Counter', () => {\n  test('starts at 0', () => {\n    render(<Counter />);\n    expect(screen.getByText('Count: 0')).toBeInTheDocument();\n  });\n\n  test('increments on click', () => {\n    render(<Counter />);\n    fireEvent.click(screen.getByRole('button', { name: /increment/i }));\n    expect(screen.getByText('Count: 1')).toBeInTheDocument();\n  });\n});",
            output: "PASS src/Counter.test.js\n  Counter\n    ✓ starts at 0 (15ms)\n    ✓ increments on click (8ms)",
            stepByStep: "1. Create test file: Component.test.js.\n2. Import render, screen, fireEvent from RTL.\n3. render(<Component />) in each test.\n4. Find elements with screen.getByRole/getByText.\n5. Simulate user actions with fireEvent/userEvent.\n6. Assert expected outcomes with expect().\n7. Run tests: npx jest or npm test.",
            keyConcepts: "- Jest: test runner, assertions, mocking\n- RTL: render, screen queries, fireEvent\n- Test behavior, not implementation\n- Query priority: role > label > text > testId\n- Async: findByText for elements that appear later\n- Mock external dependencies",
            memoryTrick: "RTL testing flow: Render → Find → Interact → Assert. RFIA — like 'RFID' tags that identify what's on the page.",
            commonMistakes: "1. Testing implementation details (checking state values) — test what the user sees instead.\n2. Using getByTestId as the first choice — use getByRole or getByText first.\n3. Not awaiting async operations — use findByText or waitFor for async rendering.\n4. Testing styling instead of behavior — 'button has class active' vs 'button shows selected state'.",
            interviewPoints: "Q: Why test by role instead of class name? A: Roles are accessible and won't break when you change CSS classes. It also verifies accessibility.\nQ: How do you test async components? A: Use findByText (returns a Promise) or waitFor(() => expect(...)) to wait for elements to appear.",
            summary: "- Jest runs tests and provides assertions\n- RTL tests from the user's perspective\n- Query by role > label > text > testId\n- fireEvent/userEvent simulates interactions\n- Test behavior, not implementation details\n- findByText for async content",
            notes: "Run tests in watch mode during development: npm test -- --watch.",
            resources: "[RTL Docs](https://testing-library.com/docs/react-testing-library/intro/)"
          },
          mcqs: [
            { question: "What is React Testing Library's core philosophy?", optionA: "Test every internal function", optionB: "Test components the way users interact with them — by role, text, and behavior", optionC: "Test CSS styles", optionD: "Test performance", correctAnswer: "B", explanation: "RTL encourages testing what users see and do, not internal implementation details like state or function calls.", difficulty: "EASY" },
            { question: "Which RTL query should you prefer for finding a button?", optionA: "getByTestId('submit-btn')", optionB: "getByRole('button', { name: /submit/i })", optionC: "querySelector('.btn')", optionD: "getByClassName('submit')", correctAnswer: "B", explanation: "getByRole is the most accessible and recommended query. It also verifies the element has the correct ARIA role.", difficulty: "MEDIUM" },
            { question: "How do you test a component that fetches data asynchronously?", optionA: "Use getByText immediately", optionB: "Use findByText which returns a Promise that resolves when the element appears", optionC: "Add a setTimeout", optionD: "Skip async tests", correctAnswer: "B", explanation: "findByText waits for the element to appear in the DOM, handling the async nature of data fetching.", difficulty: "MEDIUM" }
          ],
          practice: null,
          assignment: null
        },
        {
          name: "Web Accessibility (a11y)",
          slug: "web-accessibility",
          reqPractice: false,
          reqAssignment: false,
          lesson: {
            title: "Web Accessibility (WCAG)",
            introduction: "Web accessibility (a11y) ensures websites are usable by everyone, including people with visual, motor, auditory, and cognitive disabilities. Over 1 billion people worldwide have disabilities. WCAG (Web Content Accessibility Guidelines) defines standards: Perceivable, Operable, Understandable, Robust (POUR).",
            simpleExplanation: "Accessibility is like building a ramp alongside stairs. The stairs work for most people, but the ramp makes the building accessible to everyone — wheelchair users, parents with strollers, and people with temporary injuries.",
            whyItIsUsed: "Legal requirement in many countries (ADA, EU directive). Good for business — accessible sites reach more users. Improves SEO (screen readers and search engines both rely on semantic HTML). Essential for government and enterprise contracts.",
            realWorldAnalogy: "Curb cuts (sidewalk ramps) were built for wheelchair users but benefit everyone — cyclists, delivery carts, strollers. Accessibility features benefit all users: captions help in noisy environments, keyboard navigation helps power users.",
            syntax: "<!-- ARIA roles and labels -->\n<button aria-label='Close dialog'>×</button>\n<div role='alert'>Error: Invalid email</div>\n<img src='chart.png' alt='Sales grew 25% in Q3'>",
            explanation: "ARIA (Accessible Rich Internet Applications):\n- aria-label: provides accessible name when text isn't visible\n- aria-hidden='true': hides decorative elements from screen readers\n- role='alert': announces dynamic content to screen readers\n- aria-live='polite': announces updates without interrupting\n\nKeyboard navigation:\n- All interactive elements must be focusable (native buttons/links are; divs are not)\n- Tab: move between elements. Enter/Space: activate. Escape: close modals\n- Visible focus indicator: never use outline:none without a replacement\n- Focus trapping in modals: Tab should cycle within the modal, not escape to background\n\nColor & contrast:\n- Minimum contrast ratio 4.5:1 for normal text, 3:1 for large text\n- Don't convey info by color alone (add icons/text for colorblind users)\n\nScreen reader testing: Use NVDA (Windows, free) or VoiceOver (Mac, built-in).",
            examples: "Bad: <div onclick='submit()'>Submit</div> — not focusable, no keyboard access, no role.\nGood: <button onclick='submit()'>Submit</button> — focusable, keyboard accessible, has implicit role='button'.",
            codeExamples: "<!-- Accessible modal -->\n<div role='dialog' aria-labelledby='modal-title' aria-modal='true'>\n  <h2 id='modal-title'>Confirm Delete</h2>\n  <p>Are you sure?</p>\n  <button>Cancel</button>\n  <button>Delete</button>\n</div>\n\n<!-- Skip navigation link -->\n<a href='#main-content' class='skip-link'>Skip to main content</a>",
            output: "Screen reader announces: 'Confirm Delete dialog. Are you sure? Cancel button. Delete button.'",
            stepByStep: "1. Use semantic HTML (button, nav, main, h1-h6).\n2. Add alt text to images (descriptive for content, empty for decorative).\n3. Ensure keyboard navigation works for all interactions.\n4. Check color contrast (use WebAIM Contrast Checker).\n5. Test with a screen reader.\n6. Run Lighthouse accessibility audit.\n7. Fix all violations before shipping.",
            keyConcepts: "- WCAG POUR: Perceivable, Operable, Understandable, Robust\n- ARIA labels for non-text elements\n- Keyboard navigation for all interactions\n- Color contrast ratios (4.5:1 minimum)\n- Alt text for images\n- Focus management in modals/dialogs",
            memoryTrick: "POUR: can I Perceive it, Operate it, Understand it, and is it Robust across technologies?",
            commonMistakes: "1. Using <div> and <span> for interactive elements — they're not focusable or announced by screen readers.\n2. outline: none on focus — removes visible focus indicator for keyboard users.\n3. Alt text like 'image' or 'photo' — describe what the image shows, not what it is.\n4. Autoplaying audio/video — disorienting for screen reader users.",
            interviewPoints: "Q: What is ARIA? A: Accessible Rich Internet Applications — HTML attributes that provide accessibility information to assistive technologies.\nQ: Why use <button> instead of <div onClick>? A: <button> is natively focusable, keyboard accessible, and has an implicit role. <div> has none of these.",
            summary: "- Accessibility ensures websites work for everyone\n- WCAG POUR principles guide compliance\n- Semantic HTML provides built-in accessibility\n- ARIA supplements when HTML isn't enough\n- Keyboard navigation must work for all interactions\n- Test with screen readers and Lighthouse",
            notes: "Browser extensions: axe DevTools, WAVE Evaluation Tool for quick accessibility audits.",
            resources: "[WebAIM](https://webaim.org/)\n[WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)"
          },
          mcqs: [
            { question: "What does WCAG stand for?", optionA: "Web Component Accessibility Guide", optionB: "Web Content Accessibility Guidelines", optionC: "World Computer Access Group", optionD: "Web Code Audit Guidelines", correctAnswer: "B", explanation: "WCAG defines international standards for making web content accessible to people with disabilities.", difficulty: "EASY" },
            { question: "Why shouldn't you use outline: none on focusable elements?", optionA: "It causes errors", optionB: "Keyboard users lose the visual indicator showing which element is focused", optionC: "It removes the element from the page", optionD: "It conflicts with ARIA", correctAnswer: "B", explanation: "The focus outline is essential for keyboard navigation. Removing it makes it impossible for keyboard users to see where they are on the page.", difficulty: "MEDIUM" },
            { question: "What's wrong with using <div onclick='save()'> instead of <button onclick='save()'>?", optionA: "Divs are slower", optionB: "Divs aren't focusable, lack keyboard access, and aren't announced as interactive by screen readers", optionC: "Divs can't have onclick", optionD: "Nothing — they're equivalent", correctAnswer: "B", explanation: "Native <button> elements are keyboard focusable, activated by Enter/Space, and announced as 'button' by screen readers. <div> has none of these features.", difficulty: "HARD" }
          ],
          practice: null,
          assignment: null
        }
      ]
    }
  ],
  project: {
    title: "React Portfolio Website",
    problemStatement: "Build a responsive personal portfolio website with React, featuring multiple pages, dark/light theme toggle, contact form with validation, and optimized performance.",
    objectives: "Apply frontend skills: semantic HTML, responsive CSS, React components with hooks, context for theming, accessibility, and performance optimization.",
    requirements: "Multi-page React app with routing, responsive design, dark/light theme (Context API), contact form with validation, accessible navigation, Lighthouse score > 90.",
    technologies: "React, React Router, CSS Modules or Tailwind, Context API",
    tasks: "1. Set up React project with routing.\n2. Build reusable components (Header, Footer, Card).\n3. Implement dark/light theme with Context.\n4. Create accessible navigation with keyboard support.\n5. Build contact form with validation.\n6. Optimize with code splitting and lazy loading.\n7. Test with Jest/RTL.\n8. Deploy to Vercel.",
    expectedOutput: "A deployed portfolio with Home, Projects, About, and Contact pages. Theme toggle, responsive design, accessible navigation, 90+ Lighthouse score.",
    submissionRequirements: "GitHub repo with README. Deployed URL. Lighthouse report screenshot."
  },
  assessment: {
    title: "Frontend Development Assessment",
    description: "Test your knowledge of HTML, CSS, JavaScript, React, testing, and accessibility.",
    passingPercentage: 70,
    questions: [
      { question: "Which HTML attribute makes a form field mandatory?", optionA: "mandatory", optionB: "required", optionC: "validate", optionD: "needed", correctAnswer: "B", explanation: "The 'required' attribute prevents form submission if the field is empty." },
      { question: "What does box-sizing: border-box do?", optionA: "Adds a box shadow", optionB: "Includes padding and border in the element's width/height", optionC: "Makes the element a flex container", optionD: "Hides overflow", correctAnswer: "B", explanation: "border-box makes width include padding and border, preventing unexpected sizing." },
      { question: "What is event delegation?", optionA: "Delegating events to workers", optionB: "One listener on parent handles events for all children", optionC: "Removing event listeners", optionD: "Creating custom events", correctAnswer: "B", explanation: "One listener on a parent element uses e.target to handle events for dynamically added children." },
      { question: "What does useEffect with [] run?", optionA: "Every render", optionB: "Only on mount", optionC: "Never", optionD: "On unmount", correctAnswer: "B", explanation: "Empty dependency array means no dependencies changed, so it runs only once on mount." },
      { question: "What does React.memo prevent?", optionA: "Memory leaks", optionB: "Re-rendering when props haven't changed", optionC: "State updates", optionD: "API calls", correctAnswer: "B", explanation: "React.memo skips re-rendering a component if its props are the same as the last render." },
      { question: "Why should you use <button> instead of <div onClick>?", optionA: "Buttons are faster", optionB: "Buttons are keyboard-focusable and accessible to screen readers", optionC: "Divs can't have click events", optionD: "Buttons have built-in styles", correctAnswer: "B", explanation: "Native buttons are focusable, keyboard-accessible, and announced as interactive by screen readers." }
    ]
  }
},
{
  name: "Backend Developer",
  slug: "backend-developer",
  category: "Software Development",
  description: "Build server-side applications, REST APIs, database systems, and authentication/authorization using Node.js, Express, SQL, and Redis.",
  difficulty: "MEDIUM",
  estimatedTime: "5 Months",
  skills: "Node.js, Express, SQL, MongoDB, JWT, Redis, Message Queues",
  stages: [
    {
      name: "Stage 1: Server Fundamentals",
      concepts: [
        {
          name: "HTTP Protocol Deep Dive",
          slug: "http-protocol-deep",
          reqPractice: false, reqAssignment: false,
          lesson: {
            title: "Understanding the HTTP Protocol",
            introduction: "HTTP (HyperText Transfer Protocol) is the foundation of web communication. Every time a browser loads a page or an app calls an API, it sends an HTTP request and receives an HTTP response. Understanding request/response structure, headers, methods, and status codes is essential for backend development.",
            simpleExplanation: "HTTP is like ordering at a restaurant. You (client) send a request (your order) with specific details (headers). The kitchen (server) processes it and sends back a response (your food) with a status (success, not available, or error).",
            whyItIsUsed: "HTTP is the universal protocol for web communication. REST APIs, GraphQL, and WebSocket handshakes all use HTTP. Understanding headers, methods, and status codes lets you debug API issues, set caching policies, and implement security correctly.",
            realWorldAnalogy: "An HTTP request is like a formal letter: envelope (URL), TO address (Host header), method (please SEND me / please STORE this), body (enclosed documents), and the reply has a status (accepted/rejected/not found).",
            syntax: "GET /api/users HTTP/1.1\nHost: example.com\nAuthorization: Bearer eyJhbGci...\nAccept: application/json\n\nHTTP/1.1 200 OK\nContent-Type: application/json\n{\"users\": [...]}",
            explanation: "Request components:\n- Method: GET (read), POST (create), PUT (full update), PATCH (partial update), DELETE (remove)\n- URL: protocol + host + path + query string\n- Headers: metadata — Content-Type, Authorization, Accept, Cache-Control\n- Body: data sent with POST/PUT/PATCH (usually JSON)\n\nResponse components:\n- Status code: 1xx informational, 2xx success, 3xx redirect, 4xx client error, 5xx server error\n- Headers: Content-Type, Set-Cookie, Cache-Control, CORS headers\n- Body: response data (JSON, HTML, binary)\n\nKey headers:\n- Content-Type: what format the body is in (application/json, text/html)\n- Authorization: credentials (Bearer token, Basic auth)\n- Cache-Control: caching directives (max-age, no-cache)\n- CORS headers: Access-Control-Allow-Origin controls cross-origin requests",
            examples: "GET /api/users?page=2 → 200 OK with user list.\nPOST /api/users with {name:'Alice'} → 201 Created.\nGET /api/users/999 → 404 Not Found.\nPOST /api/login with wrong password → 401 Unauthorized.",
            codeExamples: "// Inspecting request in Express\napp.post('/api/data', (req, res) => {\n  console.log(req.method);          // POST\n  console.log(req.headers['content-type']); // application/json\n  console.log(req.body);            // parsed JSON body\n  console.log(req.query);           // query parameters\n  console.log(req.params);          // URL parameters\n  res.status(201).json({ success: true });\n});",
            output: "POST /api/data → 201 { success: true }",
            stepByStep: "1. Client constructs HTTP request (method, URL, headers, body).\n2. Request travels over TCP to server.\n3. Server parses request and routes to handler.\n4. Handler processes request and constructs response.\n5. Response (status, headers, body) sent back to client.\n6. Client processes response.",
            keyConcepts: "- Methods: GET, POST, PUT, PATCH, DELETE\n- Status codes: 2xx success, 4xx client error, 5xx server error\n- Headers carry metadata\n- Content-Type defines body format\n- Authorization header for auth tokens\n- Stateless: each request is independent",
            memoryTrick: "Status code families: 2=Success, 3=Redirect, 4=Your fault (client), 5=Our fault (server).",
            commonMistakes: "1. Using GET for data modification — GET should be safe and idempotent.\n2. Returning 200 for errors — use proper 4xx/5xx codes.\n3. Not setting Content-Type — server may not parse the body correctly.\n4. Ignoring CORS — browser blocks cross-origin requests without proper headers.",
            interviewPoints: "Q: What's the difference between 401 and 403? A: 401 Unauthorized = not authenticated (who are you?). 403 Forbidden = authenticated but not authorized (you can't do this).\nQ: Is HTTP stateless? A: Yes — each request is independent. State is maintained via cookies, tokens, or sessions.",
            summary: "- HTTP: request-response protocol\n- Methods map to CRUD operations\n- Status codes indicate success/failure type\n- Headers carry metadata (auth, content type, caching)\n- HTTP is stateless\n- Content-Type tells the parser what format to expect",
            notes: "Use browser DevTools Network tab to inspect HTTP requests and responses in real-time.",
            resources: "[MDN HTTP Overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview)"
          },
          mcqs: [
            { question: "What does a 401 status code mean?", optionA: "Success", optionB: "Not Found", optionC: "Unauthorized — authentication required", optionD: "Server Error", correctAnswer: "C", explanation: "401 means the client must authenticate (provide valid credentials) to access the resource.", difficulty: "EASY" },
            { question: "Which HTTP method is idempotent?", optionA: "POST", optionB: "PUT", optionC: "Neither", optionD: "Both", correctAnswer: "B", explanation: "PUT is idempotent — calling it multiple times produces the same result. POST creates a new resource each time.", difficulty: "MEDIUM" },
            { question: "What does the Content-Type header specify?", optionA: "The URL of the resource", optionB: "The format of the request/response body (e.g., application/json)", optionC: "The size of the response", optionD: "The authentication method", correctAnswer: "B", explanation: "Content-Type tells the recipient how to parse the body — as JSON, HTML, form data, etc.", difficulty: "EASY" }
          ],
          practice: null, assignment: null
        },
        {
          name: "Express REST APIs",
          slug: "express-rest-apis",
          reqPractice: true, reqAssignment: false,
          lesson: {
            title: "Building REST APIs with Express",
            introduction: "Express.js provides a minimal, flexible framework for building HTTP servers in Node.js. It handles routing (matching URLs to functions), request parsing, and response formatting. Combined with middleware, it's the backbone of most Node.js REST APIs.",
            simpleExplanation: "Express is like a switchboard operator. Incoming calls (requests) are routed to the right department (handler function) based on the number dialed (URL path) and type of call (HTTP method).",
            whyItIsUsed: "Express is lightweight (~2MB), has a massive ecosystem of middleware, and is the most used Node.js framework with 30M+ weekly npm downloads. It strikes the right balance between flexibility and structure.",
            realWorldAnalogy: "Like a postal sorting facility: packages (requests) arrive, get sorted by destination (route matching), processed (handler), and sent out (response).",
            syntax: "const app = express();\napp.use(express.json());\napp.get('/items', listItems);\napp.get('/items/:id', getItem);\napp.post('/items', createItem);\napp.put('/items/:id', updateItem);\napp.delete('/items/:id', deleteItem);",
            explanation: "Route parameters: /users/:id → req.params.id extracts the dynamic segment.\nQuery strings: /users?role=admin → req.query.role extracts query parameters.\nRequest body: req.body contains parsed JSON (requires express.json() middleware).\n\nRoute organization: Use express.Router() to split routes into modules:\n- userRouter handles /users/*\n- productRouter handles /products/*\n- Mount with app.use('/api/users', userRouter)\n\nResponse methods: res.json(data), res.status(201).json(data), res.sendStatus(204).\n\nError handling: Throw or next(error) → caught by error middleware (4 params).",
            examples: "GET /api/products?category=electronics&sort=price → req.query = { category: 'electronics', sort: 'price' }\nGET /api/products/42 → req.params = { id: '42' }",
            codeExamples: "// routes/users.js\nconst router = express.Router();\n\nrouter.get('/', async (req, res, next) => {\n  try {\n    const users = await db.query('SELECT * FROM users');\n    res.json(users);\n  } catch (err) {\n    next(err); // pass to error handler\n  }\n});\n\nrouter.post('/', async (req, res, next) => {\n  try {\n    const { name, email } = req.body;\n    const user = await db.query('INSERT INTO users (name,email) VALUES ($1,$2) RETURNING *', [name, email]);\n    res.status(201).json(user);\n  } catch (err) {\n    next(err);\n  }\n});\n\nmodule.exports = router;",
            output: "GET /api/users → 200 [{id:1, name:'Alice'}, ...]\nPOST /api/users {name:'Bob', email:'bob@x.com'} → 201 {id:2, name:'Bob', ...}",
            stepByStep: "1. Set up Express app with express.json().\n2. Create route files with express.Router().\n3. Define CRUD handlers with proper status codes.\n4. Use try/catch with next(err) for error handling.\n5. Mount routers: app.use('/api/resource', router).\n6. Add error middleware last: app.use((err,req,res,next) => ...).",
            keyConcepts: "- Route parameters: /users/:id\n- Query strings: /users?page=2\n- express.Router() for modular routes\n- try/catch + next(err) for async errors\n- Proper status codes: 200, 201, 204, 400, 404\n- Error middleware with 4 parameters",
            memoryTrick: "Express routes: Method + Path + Handler. MPH — like speed, routes are fast to define.",
            commonMistakes: "1. Not parsing JSON body — forgetting app.use(express.json()).\n2. Not handling async errors — unhandled rejections crash the server.\n3. Sending response twice — calling res.json() after res.send().\n4. Putting error middleware before routes — it must be last.",
            interviewPoints: "Q: How do you handle errors in async Express routes? A: Wrap handlers in try/catch and call next(err) to pass errors to the error middleware.\nQ: What's express.Router()? A: A mini-app for organizing routes into separate modules.",
            summary: "- Express routes: method + path + handler\n- req.params, req.query, req.body for input\n- express.Router() for modular organization\n- Always handle async errors with try/catch + next()\n- Use proper HTTP status codes\n- Error middleware must have 4 parameters",
            notes: "Consider Express alternatives: Fastify (faster), Koa (modern middleware), NestJS (TypeScript, structured).",
            resources: "[Express Routing Guide](https://expressjs.com/en/guide/routing.html)"
          },
          mcqs: [
            { question: "How do you access URL parameters in Express (/users/:id)?", optionA: "req.body.id", optionB: "req.params.id", optionC: "req.query.id", optionD: "req.id", correctAnswer: "B", explanation: "Route parameters defined with :name are accessible via req.params.", difficulty: "EASY" },
            { question: "Why must Express error middleware have exactly 4 parameters?", optionA: "It's a coding convention", optionB: "Express uses the parameter count to identify it as error middleware", optionC: "It handles 4 types of errors", optionD: "The 4th parameter is required by Node.js", correctAnswer: "B", explanation: "Express checks the function's .length property. 4 parameters (err, req, res, next) signals error handling middleware.", difficulty: "MEDIUM" },
            { question: "What does express.json() middleware do?", optionA: "Validates JSON syntax", optionB: "Parses incoming JSON request bodies and populates req.body", optionC: "Sends JSON responses", optionD: "Formats error messages as JSON", correctAnswer: "B", explanation: "express.json() is built-in middleware that parses JSON bodies. Without it, req.body is undefined.", difficulty: "EASY" }
          ],
          practice: { title: "CRUD API with Express", description: "Build a complete CRUD REST API for a 'books' resource with Express. Include GET (list/single), POST, PUT, DELETE with proper status codes and error handling.", difficulty: "MEDIUM", topic: "Express.js", input: "HTTP requests to /api/books endpoints", output: "JSON responses with proper status codes", examples: "POST /api/books {title:'1984'} → 201 {id:1, title:'1984'}", expectedBehavior: "Full CRUD with validation and error handling", constraints: "Use express.Router, try/catch, proper status codes", sourceType: "NATIVE", isLeetCode: false },
          assignment: null
        },
        {
          name: "Middleware & Error Handling",
          slug: "middleware-error-handling",
          reqPractice: true, reqAssignment: false,
          lesson: {
            title: "Express Middleware & Error Handling",
            introduction: "Middleware functions are the backbone of Express. They execute in sequence, each having access to the request, response, and a next() function to pass control forward. This chain pattern enables logging, authentication, rate limiting, CORS, and error handling as modular, reusable functions.",
            simpleExplanation: "Middleware is like a series of security checkpoints at an airport. Your request goes through check-in (body parsing) → security (authentication) → customs (authorization) → gate (route handler). Each checkpoint can pass you forward (next()) or stop you (send response).",
            whyItIsUsed: "Without middleware, you'd repeat authentication checks, logging, and validation in every route handler. Middleware lets you write these once and apply them to all routes or specific routes as needed.",
            realWorldAnalogy: "Like an assembly line where each station adds something: Station 1 parses the body, Station 2 checks the auth token, Station 3 logs the request, Station 4 (the route handler) does the actual work.",
            syntax: "// Custom middleware\nconst authMiddleware = (req, res, next) => {\n  const token = req.headers.authorization?.split(' ')[1];\n  if (!token) return res.status(401).json({ error: 'No token' });\n  try {\n    req.user = jwt.verify(token, SECRET);\n    next(); // proceed to route handler\n  } catch { res.status(401).json({ error: 'Invalid token' }); }\n};",
            explanation: "Middleware execution order: defined first = executes first. app.use() applies to all routes below it.\n\nTypes:\n- Application-level: app.use(logger) — runs on every request\n- Route-level: router.use(auth) — runs on routes in that router\n- Route-specific: app.get('/admin', auth, adminHandler) — runs only for this route\n- Error-handling: (err, req, res, next) — catches errors from next(err)\n- Built-in: express.json(), express.static()\n\nnext() control flow:\n- next() → passes to next middleware\n- next(err) → skips to error middleware\n- res.send() without next() → ends the chain\n- Neither next() nor response → request hangs",
            examples: "Logger: logs method, URL, and response time.\nAuth: verifies JWT token, attaches user to req.\nValidator: checks required fields exist in req.body.\nCORS: sets Access-Control-Allow-Origin headers.",
            codeExamples: "// Logger middleware\nconst logger = (req, res, next) => {\n  const start = Date.now();\n  res.on('finish', () => {\n    console.log(`${req.method} ${req.url} ${res.statusCode} ${Date.now()-start}ms`);\n  });\n  next();\n};\n\n// Error handler (must be last)\napp.use((err, req, res, next) => {\n  console.error(err.stack);\n  res.status(err.status || 500).json({\n    error: err.message || 'Internal Server Error'\n  });\n});\n\n// Apply selectively\napp.get('/public', publicHandler);\napp.get('/private', authMiddleware, privateHandler);",
            output: "GET /public 200 5ms (no auth check)\nGET /private without token → 401 { error: 'No token' }\nGET /private with valid token → 200 (auth passes, handler runs)",
            stepByStep: "1. Write middleware as (req, res, next) => { ... next(); }.\n2. Register global middleware with app.use() before routes.\n3. Apply selective middleware as route arguments.\n4. Always call next() or send a response.\n5. Pass errors with next(err).\n6. Define error middleware last with 4 parameters.",
            keyConcepts: "- Middleware: (req, res, next) => { ... }\n- next() passes control forward\n- next(err) skips to error handler\n- Order matters: first defined = first executed\n- Error middleware has 4 parameters\n- Selective application per route or router",
            memoryTrick: "Middleware chain: Parse → Authenticate → Authorize → Handle → Errors. PAAHE — like 'pathway' through your server.",
            commonMistakes: "1. Forgetting next() — request hangs indefinitely.\n2. Calling next() AND sending a response — headers already sent error.\n3. Defining error middleware before routes — it won't catch anything.\n4. Not wrapping async middleware in try/catch — unhandled rejections.",
            interviewPoints: "Q: What's the difference between next() and next(err)? A: next() passes to the next regular middleware. next(err) jumps to error-handling middleware.\nQ: How do you apply middleware to specific routes? A: Pass it as an argument: app.get('/path', middleware, handler).",
            summary: "- Middleware: functions in a chain, each can modify req/res\n- next() to continue, next(err) for errors\n- Global with app.use(), selective per route\n- Error middleware: 4 params, defined last\n- Built-in: express.json(), express.static()\n- Always call next() or send a response",
            notes: "Popular middleware: cors, helmet (security headers), morgan (logging), express-rate-limit.",
            resources: "[Express Middleware Guide](https://expressjs.com/en/guide/using-middleware.html)"
          },
          mcqs: [
            { question: "What does next(err) do in Express middleware?", optionA: "Calls the next regular middleware", optionB: "Skips to the error-handling middleware", optionC: "Throws an exception", optionD: "Logs the error", correctAnswer: "B", explanation: "Passing an argument to next() causes Express to skip all remaining regular middleware and go directly to error handlers.", difficulty: "MEDIUM" },
            { question: "In what order does Express execute middleware?", optionA: "Random", optionB: "Alphabetical by function name", optionC: "In the order they are defined (first app.use = first to run)", optionD: "Reverse order", correctAnswer: "C", explanation: "Middleware executes in the order registered. app.use(a); app.use(b); → a runs before b.", difficulty: "EASY" },
            { question: "How do you apply auth middleware to only one route?", optionA: "app.use(auth)", optionB: "app.get('/admin', auth, handler)", optionC: "auth.apply('/admin')", optionD: "router.auth('/admin')", correctAnswer: "B", explanation: "Pass middleware as an argument before the handler. It runs only for that specific route.", difficulty: "EASY" }
          ],
          practice: { title: "Custom Middleware Chain", description: "Build an Express app with custom middleware: request logger, auth validator (check for API key header), request validator (check required body fields), and centralized error handler.", difficulty: "MEDIUM", topic: "Middleware", input: "Various HTTP requests with/without API key and body", output: "Proper responses based on middleware checks", examples: "No API key → 401, missing fields → 400, valid → 200", expectedBehavior: "Middleware chain processes requests in order", constraints: "Use next() and next(err) properly", sourceType: "NATIVE", isLeetCode: false },
          assignment: null
        }
      ]
    },
    {
      name: "Stage 2: Database Layer",
      concepts: [
        {
          name: "SQL Queries & Joins",
          slug: "sql-queries-joins",
          reqPractice: true, reqAssignment: false,
          lesson: {
            title: "SQL Queries, JOINs & Aggregation",
            introduction: "SQL is the standard language for relational databases. SELECT retrieves data, JOIN combines related tables, GROUP BY aggregates data, and subqueries enable complex nested queries. Mastering these lets you extract any insight from a relational database.",
            simpleExplanation: "SQL is like asking a librarian specific questions: 'Show me all books (SELECT) by this author (WHERE) published after 2020 (AND), grouped by genre (GROUP BY), with the count (COUNT) for each genre (HAVING count > 5)'.",
            whyItIsUsed: "Relational databases store most of the world's structured data. SQL is the universal interface — the same queries work across PostgreSQL, MySQL, SQLite, and SQL Server with minor syntax differences.",
            realWorldAnalogy: "JOINs are like matching student IDs across two lists — the class roster (students table) and the grades sheet (grades table). INNER JOIN shows only students who have grades. LEFT JOIN shows all students, even those without grades.",
            syntax: "SELECT u.name, COUNT(o.id) as orders\nFROM users u\nLEFT JOIN orders o ON u.id = o.user_id\nWHERE u.active = true\nGROUP BY u.id, u.name\nHAVING COUNT(o.id) > 5\nORDER BY orders DESC\nLIMIT 10;",
            explanation: "JOIN types:\n- INNER JOIN: rows matching in both tables\n- LEFT JOIN: all left rows + matching right (NULL if no match)\n- RIGHT JOIN: all right rows + matching left\n- FULL OUTER JOIN: all rows from both (NULL where no match)\n- Self-join: join a table with itself (employee → manager)\n\nAggregation:\n- COUNT, SUM, AVG, MIN, MAX\n- GROUP BY groups rows for aggregation\n- WHERE filters before grouping, HAVING filters after\n\nExecution order: FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT",
            examples: "Find users with no orders: SELECT u.* FROM users u LEFT JOIN orders o ON u.id = o.user_id WHERE o.id IS NULL;\n\nTop 5 products by revenue: SELECT p.name, SUM(oi.quantity * oi.price) as revenue FROM products p JOIN order_items oi ON p.id = oi.product_id GROUP BY p.id ORDER BY revenue DESC LIMIT 5;",
            codeExamples: "-- Users who ordered more than $500 total\nSELECT u.name, SUM(o.total) as total_spent\nFROM users u\nINNER JOIN orders o ON u.id = o.user_id\nGROUP BY u.id, u.name\nHAVING SUM(o.total) > 500\nORDER BY total_spent DESC;\n\n-- Subquery: users with above-average spending\nSELECT name FROM users\nWHERE id IN (\n  SELECT user_id FROM orders\n  GROUP BY user_id\n  HAVING SUM(total) > (SELECT AVG(total) FROM orders)\n);",
            output: "name    | total_spent\nAlice   | 1250.00\nBob     | 890.50",
            stepByStep: "1. Identify which tables contain the data you need.\n2. Determine the JOIN type based on whether you need all rows or only matches.\n3. Add WHERE to filter individual rows.\n4. Add GROUP BY for aggregation.\n5. Add HAVING to filter groups.\n6. ORDER BY and LIMIT for sorting and pagination.",
            keyConcepts: "- SELECT retrieves columns, WHERE filters rows\n- JOIN combines tables via relationships\n- LEFT JOIN preserves all left-table rows\n- GROUP BY + aggregates (COUNT, SUM, AVG)\n- WHERE filters rows, HAVING filters groups\n- Execution order ≠ writing order",
            memoryTrick: "JOIN types: INNER = both match, LEFT = all left + matches, RIGHT = all right + matches.",
            commonMistakes: "1. Using WHERE after GROUP BY for aggregate filtering — use HAVING.\n2. SELECT columns not in GROUP BY — ambiguous results.\n3. Forgetting NULL behavior: NULL != NULL, use IS NULL.\n4. N+1 query problem — use JOIN instead of querying in a loop.",
            interviewPoints: "Q: WHERE vs HAVING? A: WHERE filters rows before grouping. HAVING filters groups after aggregation.\nQ: What is the N+1 problem? A: Querying a list, then querying each item's related data in a loop. Fix: JOIN or batch query.",
            summary: "- SELECT/FROM/WHERE for basic queries\n- JOIN combines related tables\n- GROUP BY + HAVING for aggregation\n- LEFT JOIN preserves rows without matches\n- SQL execution order differs from writing order\n- Use EXPLAIN to understand query performance",
            notes: "Practice on SQLBolt.com or HackerRank SQL challenges.",
            resources: "[SQLBolt](https://sqlbolt.com/)"
          },
          mcqs: [
            { question: "What does a LEFT JOIN return when there's no matching row in the right table?", optionA: "The row is excluded", optionB: "An error", optionC: "The left table row with NULL values for right table columns", optionD: "A duplicate of the left row", correctAnswer: "C", explanation: "LEFT JOIN returns ALL rows from the left table. Non-matching right table columns are filled with NULL.", difficulty: "EASY" },
            { question: "What is the difference between WHERE and HAVING?", optionA: "WHERE is faster", optionB: "WHERE filters individual rows before grouping; HAVING filters groups after aggregation", optionC: "They are interchangeable", optionD: "HAVING only works with COUNT", correctAnswer: "B", explanation: "WHERE operates on individual rows before GROUP BY. HAVING operates on aggregated groups after GROUP BY.", difficulty: "MEDIUM" },
            { question: "In what order does SQL actually execute a query?", optionA: "SELECT → FROM → WHERE", optionB: "FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY", optionC: "Top to bottom as written", optionD: "ORDER BY first, then SELECT", correctAnswer: "B", explanation: "SQL processes FROM/JOIN first to identify the data source, then filters (WHERE), groups (GROUP BY), and finally selects and sorts.", difficulty: "HARD" }
          ],
          practice: { title: "SQL Query Practice", description: "Write queries: 1) Find the top 3 customers by total spending. 2) List products that have never been ordered. 3) Calculate month-over-month revenue growth.", difficulty: "MEDIUM", topic: "SQL", input: "Tables: customers, orders, order_items, products", output: "Correct query results", examples: "SELECT c.name, SUM(o.total) FROM customers c JOIN orders o ON...", expectedBehavior: "Correct use of JOINs, GROUP BY, and subqueries", constraints: "Standard SQL syntax", sourceType: "NATIVE", isLeetCode: false },
          assignment: null
        },
        {
          name: "NoSQL with MongoDB",
          slug: "nosql-mongodb",
          reqPractice: true, reqAssignment: false,
          lesson: {
            title: "NoSQL Databases & MongoDB",
            introduction: "MongoDB is a document database that stores data as flexible JSON-like documents (BSON) instead of rigid table rows. Documents can have nested objects, arrays, and varying structures within the same collection — no schema migration needed to add a new field.",
            simpleExplanation: "SQL tables are like spreadsheets with fixed columns — every row has the same structure. MongoDB documents are like filing cabinets — each folder (document) can contain different items, and you can add new sections without restructuring the entire cabinet.",
            whyItIsUsed: "MongoDB excels for: rapidly evolving schemas (startups), hierarchical/nested data (user profiles with addresses, orders with items), horizontal scaling (sharding), and high write throughput. It's the most popular NoSQL database.",
            realWorldAnalogy: "A SQL table is like a standardized government form — every person fills the same fields. A MongoDB document is like a personal notebook — everyone structures their notes differently, with different sections and details.",
            syntax: "// MongoDB operations\ndb.users.insertOne({ name: 'Alice', age: 25, hobbies: ['chess', 'hiking'] });\ndb.users.find({ age: { $gte: 18 } });\ndb.users.updateOne({ name: 'Alice' }, { $set: { age: 26 } });\ndb.users.deleteOne({ name: 'Alice' });",
            explanation: "Core concepts:\n- Database → Collections → Documents\n- Documents are BSON (Binary JSON): supports strings, numbers, arrays, nested objects, dates, ObjectId\n- _id field: auto-generated unique identifier (ObjectId)\n- No schema enforcement by default (but Mongoose adds it)\n\nQuery operators:\n- Comparison: $eq, $gt, $gte, $lt, $lte, $ne, $in\n- Logical: $and, $or, $not\n- Array: $elemMatch, $size, $all\n\nAggregation pipeline: chain of stages that process documents:\n$match (filter) → $group (aggregate) → $sort → $project (reshape)\n\nMongoDB vs SQL: No JOINs (use embedded documents or $lookup). Denormalization is the norm — embed related data in the same document instead of normalizing into separate tables.",
            examples: "SQL: users table + addresses table with foreign key.\nMongoDB: user document with embedded address object — no JOIN needed.\n\n{ name: 'Alice', address: { street: '123 Main', city: 'NYC' }, orders: [{product: 'Book', qty: 2}] }",
            codeExamples: "// Mongoose (Node.js ODM)\nconst userSchema = new mongoose.Schema({\n  name: { type: String, required: true },\n  email: { type: String, unique: true },\n  address: { street: String, city: String },\n  createdAt: { type: Date, default: Date.now }\n});\n\nconst User = mongoose.model('User', userSchema);\n\n// CRUD\nconst user = await User.create({ name: 'Alice', email: 'a@b.com' });\nconst users = await User.find({ name: /ali/i }); // regex search\nawait User.updateOne({ _id: id }, { $set: { name: 'Bob' } });\nawait User.deleteOne({ _id: id });",
            output: "User.find() → [{ _id: ObjectId(...), name: 'Alice', email: 'a@b.com', createdAt: ... }]",
            stepByStep: "1. Choose MongoDB when data is hierarchical or schema is evolving.\n2. Design documents by embedding related data (denormalization).\n3. Use Mongoose for schema validation in Node.js.\n4. Use aggregation pipeline for complex queries.\n5. Create indexes on frequently queried fields.\n6. Use $lookup only when embedding doesn't make sense.",
            keyConcepts: "- Documents instead of rows, collections instead of tables\n- Flexible schema — fields can vary between documents\n- Embed related data instead of JOIN\n- Query operators: $eq, $gt, $in, $or\n- Aggregation pipeline for complex analytics\n- Mongoose adds schema validation to Node.js",
            memoryTrick: "MongoDB = Documents in Collections in Databases. DCB — like a filing system.",
            commonMistakes: "1. Over-normalizing in MongoDB (creating separate collections with references) — loses the document model benefits.\n2. Not creating indexes — full collection scans on large datasets.\n3. Embedding too much — documents have a 16MB size limit.\n4. Using MongoDB for highly relational data — SQL is better for complex JOINs.",
            interviewPoints: "Q: When would you choose MongoDB over SQL? A: Evolving schemas, hierarchical data, high write throughput, horizontal scaling needs.\nQ: What's the difference between embedding and referencing? A: Embedding stores related data inside the document (fast reads). Referencing stores an ID and requires a separate query (like a foreign key).",
            summary: "- MongoDB stores flexible JSON-like documents\n- No fixed schema — easy to evolve\n- Embed related data instead of JOINing\n- Query operators for flexible filtering\n- Aggregation pipeline for analytics\n- Use SQL for heavily relational data",
            notes: "MongoDB Atlas provides a free cloud-hosted database. Use Compass for a visual GUI.",
            resources: "[MongoDB University](https://learn.mongodb.com/)"
          },
          mcqs: [
            { question: "What is the main structural difference between MongoDB and SQL databases?", optionA: "MongoDB is faster", optionB: "MongoDB stores flexible JSON-like documents; SQL stores fixed-schema rows in tables", optionC: "MongoDB doesn't support queries", optionD: "SQL can't handle large data", correctAnswer: "B", explanation: "MongoDB uses flexible documents that can have varying structures. SQL uses rigid table schemas where every row has the same columns.", difficulty: "EASY" },
            { question: "What does the MongoDB $lookup aggregation stage do?", optionA: "Searches for text", optionB: "Performs a left outer join with another collection", optionC: "Looks up the document count", optionD: "Creates an index", correctAnswer: "B", explanation: "$lookup is MongoDB's equivalent of a SQL LEFT JOIN — it matches documents from another collection.", difficulty: "MEDIUM" },
            { question: "What is the maximum document size in MongoDB?", optionA: "1 MB", optionB: "16 MB", optionC: "100 MB", optionD: "Unlimited", correctAnswer: "B", explanation: "MongoDB documents have a 16 MB size limit. For larger data, use GridFS.", difficulty: "MEDIUM" }
          ],
          practice: { title: "MongoDB CRUD", description: "Build a Node.js script using Mongoose that creates a blog schema (title, content, author, tags array, comments array), performs CRUD operations, and runs an aggregation to find the most active author.", difficulty: "MEDIUM", topic: "MongoDB", input: "Blog post data", output: "CRUD results and aggregation output", examples: "await Post.find({ tags: 'javascript' })", expectedBehavior: "All CRUD operations and aggregation pipeline work correctly", constraints: "Use Mongoose with schema validation", sourceType: "NATIVE", isLeetCode: false },
          assignment: null
        },
        {
          name: "Database Indexing",
          slug: "database-indexing",
          reqPractice: false, reqAssignment: false,
          lesson: {
            title: "Database Indexing & Query Optimization",
            introduction: "An index is a data structure (usually a B-tree) that speeds up data retrieval by maintaining a sorted reference to rows. Without an index, the database must scan every row (full table scan). With an index on the searched column, it can jump directly to matching rows — like a book's index vs reading every page.",
            simpleExplanation: "Finding a word in a 500-page book: without an index, you read every page (full table scan). With a back-of-book index, you look up the word and go directly to page 247 (indexed lookup). That's the difference between O(n) and O(log n).",
            whyItIsUsed: "A query on 1 million rows: without index = ~1 second (full scan). With index = ~1 millisecond (B-tree lookup). Indexes are critical for production database performance but come with write-speed and storage trade-offs.",
            realWorldAnalogy: "Like a library card catalog. Without it, finding a specific book means checking every shelf. With the catalog sorted by title, you find the shelf location in seconds.",
            syntax: "-- Create index\nCREATE INDEX idx_users_email ON users(email);\n\n-- Composite index\nCREATE INDEX idx_orders_user_date ON orders(user_id, created_at);\n\n-- Analyze query plan\nEXPLAIN ANALYZE SELECT * FROM users WHERE email = 'alice@example.com';",
            explanation: "B-tree index: The default index type. Keeps data sorted in a balanced tree. Lookups, range queries, and ORDER BY are O(log n).\n\nComposite index: Index on multiple columns (user_id, created_at). Follows the leftmost prefix rule — an index on (A, B, C) speeds up queries on A, (A,B), or (A,B,C), but NOT queries on B alone or (B,C).\n\nCovering index: An index that contains all columns needed by a query — the database reads from the index without touching the table.\n\nEXPLAIN: Shows the query execution plan — whether it uses an index (Index Scan) or reads everything (Seq Scan). EXPLAIN ANALYZE actually runs the query and shows real timing.\n\nTrade-offs: Indexes speed up reads but slow down writes (INSERT/UPDATE/DELETE must also update the index). Don't index columns that are rarely queried.",
            examples: "EXPLAIN SELECT * FROM users WHERE email = 'alice@x.com';\nWithout index: Seq Scan on users, cost=0..1000, rows=100000\nWith index: Index Scan using idx_users_email, cost=0..5, rows=1",
            codeExamples: "-- Before: slow query (full table scan)\nSELECT * FROM orders WHERE user_id = 42 AND status = 'active';\n-- Execution time: 850ms\n\n-- Create composite index\nCREATE INDEX idx_orders_user_status ON orders(user_id, status);\n\n-- After: fast query (index scan)\nSELECT * FROM orders WHERE user_id = 42 AND status = 'active';\n-- Execution time: 2ms",
            output: "Before index: 850ms (Seq Scan)\nAfter index: 2ms (Index Scan) — 425x faster",
            stepByStep: "1. Identify slow queries with EXPLAIN ANALYZE.\n2. Look for Seq Scan on large tables.\n3. Create indexes on columns in WHERE, JOIN ON, and ORDER BY.\n4. Use composite indexes for multi-column queries.\n5. Follow the leftmost prefix rule.\n6. Monitor index usage — drop unused indexes.",
            keyConcepts: "- B-tree: sorted tree for O(log n) lookups\n- Composite index: multi-column, leftmost prefix rule\n- Covering index: all query columns in the index\n- EXPLAIN: shows query execution plan\n- Trade-off: faster reads, slower writes\n- Don't over-index — each index costs storage and write speed",
            memoryTrick: "Leftmost prefix rule: index on (A,B,C) helps A, AB, ABC — but NOT B or BC alone. Read left to right.",
            commonMistakes: "1. Creating indexes on every column — slows down writes significantly.\n2. Not using EXPLAIN to verify the index is actually used.\n3. Violating leftmost prefix: index on (A,B) doesn't help WHERE B = 1.\n4. Indexing low-cardinality columns (e.g., boolean) — index scan is slower than full scan.",
            interviewPoints: "Q: What is a composite index? A: An index on multiple columns. Follows leftmost prefix rule — index on (A,B) helps queries on A or (A,B), not B alone.\nQ: When should you NOT add an index? A: On columns rarely used in WHERE/JOIN, on tables with heavy writes, or on low-cardinality columns.",
            summary: "- Indexes: sorted data structures for fast lookups\n- B-tree: O(log n) instead of O(n) full scan\n- Composite indexes: leftmost prefix rule\n- EXPLAIN ANALYZE to verify query plans\n- Trade-off: faster reads, slower writes\n- Index columns used in WHERE, JOIN, ORDER BY",
            notes: "Use EXPLAIN ANALYZE regularly. Most production performance issues are solved by adding the right index.",
            resources: "[Use The Index, Luke](https://use-the-index-luke.com/)"
          },
          mcqs: [
            { question: "What problem do database indexes solve?", optionA: "Data corruption", optionB: "Slow queries by avoiding full table scans", optionC: "Storage space", optionD: "Security vulnerabilities", correctAnswer: "B", explanation: "Indexes provide sorted references to rows, allowing O(log n) lookups instead of O(n) full table scans.", difficulty: "EASY" },
            { question: "An index on (user_id, status) helps which query?", optionA: "WHERE status = 'active'", optionB: "WHERE user_id = 42 AND status = 'active'", optionC: "WHERE status = 'active' AND user_id = 42 (different order)", optionD: "Both B and C", correctAnswer: "D", explanation: "The query optimizer can use the index regardless of WHERE clause order. Both queries match the leftmost prefix (user_id).", difficulty: "HARD" },
            { question: "What does EXPLAIN ANALYZE show?", optionA: "The table schema", optionB: "The query execution plan with actual timing and whether indexes are used", optionC: "The index structure", optionD: "The database size", correctAnswer: "B", explanation: "EXPLAIN ANALYZE runs the query and shows the execution plan including scan type (Index vs Seq), actual timing, and rows examined.", difficulty: "MEDIUM" }
          ],
          practice: null, assignment: null
        }
      ]
    },
    {
      name: "Stage 3: Backend Architecture",
      concepts: [
        {
          name: "JWT Authentication",
          slug: "jwt-authentication",
          reqPractice: false, reqAssignment: false,
          lesson: {
            title: "JWT Authentication & Authorization",
            introduction: "JSON Web Token (JWT) is a compact, URL-safe token format for securely transmitting claims between parties. It's the standard for stateless authentication in modern APIs — the server doesn't need to store session data because all necessary info is encoded in the token itself.",
            simpleExplanation: "A JWT is like a stamped wristband at a concert. The stamp (digital signature) proves it's genuine. The wristband color (claims) shows your access level (VIP, general). Guards (middleware) just check the wristband without calling the ticket office (database) every time.",
            whyItIsUsed: "JWT enables stateless auth — the server doesn't store sessions. This makes horizontal scaling easy (any server can verify the token). JWTs work across different domains and services, making them ideal for microservices and SPAs.",
            realWorldAnalogy: "Like a driver's license: it contains your info (claims), has a photo and hologram (signature verification), and any police officer can verify it without calling the DMV (stateless).",
            syntax: "// JWT structure: header.payload.signature\n// eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOjF9.signature\n\nconst token = jwt.sign({ userId: 1, role: 'admin' }, SECRET, { expiresIn: '1h' });\nconst decoded = jwt.verify(token, SECRET); // { userId: 1, role: 'admin' }",
            explanation: "JWT structure (3 parts separated by dots):\n1. Header: algorithm and token type {\"alg\":\"HS256\",\"typ\":\"JWT\"}\n2. Payload: claims — user data, expiration, issued-at {\"userId\":1,\"exp\":1234}\n3. Signature: HMAC(base64(header) + '.' + base64(payload), secret)\n\nAccess vs Refresh tokens:\n- Access token: short-lived (15min–1hr), sent with every request\n- Refresh token: long-lived (7–30 days), used only to get new access tokens\n- When access token expires, client sends refresh token to get a new access token without re-login\n\nStorage: httpOnly cookies (secure, no XSS access) or localStorage (convenient but XSS-vulnerable).\n\nNever store sensitive data in JWT payload — it's base64 encoded (readable), not encrypted.",
            examples: "Login flow: Client sends credentials → Server verifies → Server creates JWT → Client stores token → Client sends token in Authorization header → Server verifies token on each request.",
            codeExamples: "const jwt = require('jsonwebtoken');\n\n// Login route\napp.post('/login', async (req, res) => {\n  const user = await findUser(req.body.email);\n  if (!user || !bcrypt.compareSync(req.body.password, user.hash)) {\n    return res.status(401).json({ error: 'Invalid credentials' });\n  }\n  const token = jwt.sign({ id: user.id, role: user.role }, SECRET, { expiresIn: '1h' });\n  res.json({ token });\n});\n\n// Auth middleware\nfunction auth(req, res, next) {\n  const token = req.headers.authorization?.split(' ')[1];\n  try {\n    req.user = jwt.verify(token, SECRET);\n    next();\n  } catch { res.status(401).json({ error: 'Invalid token' }); }\n}",
            output: "POST /login → { token: 'eyJhbG...' }\nGET /api/profile (with token) → { id: 1, name: 'Alice' }\nGET /api/profile (without token) → 401 { error: 'Invalid token' }",
            stepByStep: "1. User sends login credentials.\n2. Server verifies credentials against database.\n3. Server creates JWT with user claims and expiration.\n4. Client stores token (httpOnly cookie preferred).\n5. Client sends token in Authorization: Bearer <token> header.\n6. Server middleware verifies token on protected routes.\n7. On expiry, use refresh token to get new access token.",
            keyConcepts: "- JWT: header.payload.signature\n- Stateless: server doesn't store sessions\n- Access token: short-lived, sent with requests\n- Refresh token: long-lived, gets new access tokens\n- httpOnly cookies: secure storage\n- Never store secrets in JWT payload",
            memoryTrick: "JWT has 3 parts like a sandwich: Header (top bread), Payload (filling), Signature (bottom bread that holds it together).",
            commonMistakes: "1. Storing JWTs in localStorage — vulnerable to XSS attacks.\n2. Not setting expiration — tokens valid forever if stolen.\n3. Putting sensitive data in payload — it's only encoded, not encrypted.\n4. Not implementing refresh tokens — users must re-login on every token expiry.",
            interviewPoints: "Q: How is JWT different from session-based auth? A: Sessions store state on the server (memory/DB). JWT is stateless — all info is in the token. JWT scales better but can't be revoked without a blacklist.\nQ: Where should you store JWTs? A: httpOnly, secure, sameSite cookies. Not localStorage (XSS risk).",
            summary: "- JWT: stateless auth token with header.payload.signature\n- Access tokens for requests, refresh tokens for renewal\n- Store in httpOnly cookies, not localStorage\n- Always set expiration\n- Never put secrets in the payload\n- Middleware verifies on every protected request",
            notes: "Use bcrypt to hash passwords before storing. Never store plain-text passwords.",
            resources: "[JWT.io](https://jwt.io/)"
          },
          mcqs: [
            { question: "What are the three parts of a JWT?", optionA: "Username, password, token", optionB: "Header, payload, signature", optionC: "Key, value, hash", optionD: "Request, response, cookie", correctAnswer: "B", explanation: "JWT = base64(header) + '.' + base64(payload) + '.' + signature. The signature verifies the token wasn't tampered with.", difficulty: "EASY" },
            { question: "Why shouldn't you store JWTs in localStorage?", optionA: "localStorage is too slow", optionB: "JavaScript (including XSS attacks) can read localStorage, exposing the token", optionC: "localStorage has a size limit", optionD: "JWTs are too large", correctAnswer: "B", explanation: "XSS attacks can inject JavaScript that reads localStorage and steals the token. httpOnly cookies are inaccessible to JavaScript.", difficulty: "MEDIUM" },
            { question: "What is the purpose of a refresh token?", optionA: "To encrypt the access token", optionB: "To obtain a new access token when the current one expires, without re-login", optionC: "To refresh the page", optionD: "To log out the user", correctAnswer: "B", explanation: "Refresh tokens are long-lived. When the short-lived access token expires, the client exchanges the refresh token for a new access token.", difficulty: "MEDIUM" }
          ],
          practice: null, assignment: null
        },
        {
          name: "Redis Caching",
          slug: "redis-caching-backend",
          reqPractice: false, reqAssignment: false,
          lesson: {
            title: "Caching with Redis",
            introduction: "Redis is an in-memory data store used as a cache, session store, and message broker. It stores data in RAM, providing sub-millisecond response times. The most common use case is caching database query results to reduce load and improve API response times.",
            simpleExplanation: "Redis is like a sticky note on your monitor with frequently used info. Instead of opening a filing cabinet (database) every time, you glance at the sticky note (Redis). If the info is there (cache hit), instant answer. If not (cache miss), check the cabinet and update the note.",
            whyItIsUsed: "Database queries take 5-100ms. Redis reads take <1ms. For data read frequently but changed rarely (user profiles, product catalogs, config), caching in Redis can reduce API response times by 50-100x.",
            realWorldAnalogy: "Like a fast-food drive-through keeping popular items pre-made. Most orders are served instantly from the warmer (cache). Only unusual orders go to the kitchen (database).",
            syntax: "// Redis commands\nSET user:123 '{\"name\":\"Alice\"}' EX 3600\nGET user:123\nDEL user:123\nEXISTS user:123\nTTL user:123",
            explanation: "Redis data structures:\n- Strings: basic key-value (SET/GET)\n- Hashes: field-value pairs for an object (HSET/HGET)\n- Lists: ordered collection (LPUSH/RPUSH/LRANGE)\n- Sets: unique values (SADD/SMEMBERS)\n- Sorted Sets: sets with scores (ZADD/ZRANGE)\n\nCache-aside pattern:\n1. Check Redis for cached data.\n2. On hit: return cached data.\n3. On miss: query database, store result in Redis with TTL, return.\n\nTTL (Time To Live): Auto-expire keys after N seconds. Prevents stale data and memory bloat.\n\nCache invalidation: When data changes, delete or update the cached version. This is the hardest part — 'There are only two hard things in CS: cache invalidation and naming things.'",
            examples: "Without cache: GET /api/users → DB query (50ms) every time.\nWith cache: GET /api/users → Redis (0.5ms) on hit, DB (50ms) on miss + cache for 5 min.",
            codeExamples: "const redis = require('redis');\nconst client = redis.createClient();\n\nasync function getUser(id) {\n  // Check cache\n  const cached = await client.get(`user:${id}`);\n  if (cached) return JSON.parse(cached);\n  \n  // Cache miss — query DB\n  const user = await db.query('SELECT * FROM users WHERE id = $1', [id]);\n  \n  // Store in cache with 1-hour TTL\n  await client.setEx(`user:${id}`, 3600, JSON.stringify(user));\n  return user;\n}\n\n// Invalidate on update\nasync function updateUser(id, data) {\n  await db.query('UPDATE users SET name=$1 WHERE id=$2', [data.name, id]);\n  await client.del(`user:${id}`); // invalidate cache\n}",
            output: "First request: 50ms (DB + cache store)\nSubsequent requests: <1ms (cache hit)\nAfter update: next request is 50ms (cache miss), then <1ms again",
            stepByStep: "1. Identify frequently read, rarely changed data.\n2. Install Redis and a client library.\n3. Implement cache-aside: check cache → miss → query DB → store in cache.\n4. Set appropriate TTL based on data freshness needs.\n5. Invalidate cache when data is updated/deleted.\n6. Monitor cache hit rate.",
            keyConcepts: "- Redis: in-memory store, sub-millisecond reads\n- Cache-aside: check cache → DB on miss → store\n- TTL: auto-expiration prevents stale data\n- Cache invalidation on data changes\n- Data structures: strings, hashes, lists, sets\n- Cache hit rate = cache effectiveness",
            memoryTrick: "Cache pattern: 'Check-Fetch-Store'. CFS — like a three-step recipe for speed.",
            commonMistakes: "1. Not setting TTL — cache grows forever, eats all memory.\n2. Not invalidating on updates — users see stale data.\n3. Caching rarely accessed data — wastes memory with no benefit.\n4. Cache stampede: popular key expires, 100 concurrent requests all hit the DB. Fix: use locking.",
            interviewPoints: "Q: What is cache-aside? A: Application checks cache first. On miss, queries the database, stores the result in cache, and returns it.\nQ: What is cache invalidation? A: Removing or updating cached data when the source data changes. It's the hardest problem in caching.",
            summary: "- Redis provides sub-millisecond in-memory reads\n- Cache-aside: check cache → DB on miss → store\n- TTL prevents stale data and memory bloat\n- Invalidate cache when source data changes\n- Monitor hit rate to measure effectiveness\n- Don't cache everything — focus on hot data",
            notes: "Redis also works as a session store, rate limiter (INCR + EXPIRE), and pub/sub message broker.",
            resources: "[Redis Docs](https://redis.io/docs/)"
          },
          mcqs: [
            { question: "What makes Redis faster than a traditional database for reads?", optionA: "Better query language", optionB: "Data is stored in RAM (memory) instead of disk", optionC: "It uses a newer protocol", optionD: "It compresses data", correctAnswer: "B", explanation: "Redis stores all data in memory (RAM), which has nanosecond access times vs disk's millisecond access times.", difficulty: "EASY" },
            { question: "What is TTL in Redis?", optionA: "Total Transfer Length", optionB: "Time To Live — automatically deletes the key after N seconds", optionC: "Transaction Time Lock", optionD: "Type of data structure", correctAnswer: "B", explanation: "TTL sets an expiration on a key. After the specified seconds, Redis automatically deletes it. Prevents stale cache data.", difficulty: "EASY" },
            { question: "In cache-aside pattern, when does the database get queried?", optionA: "Every request", optionB: "Only when the cache doesn't have the data (cache miss)", optionC: "Never — only cache is used", optionD: "At scheduled intervals", correctAnswer: "B", explanation: "Cache-aside first checks the cache. Only on a miss does it query the database, then stores the result in cache for future requests.", difficulty: "MEDIUM" }
          ],
          practice: null, assignment: null
        },
        {
          name: "Message Queues",
          slug: "message-queues",
          reqPractice: false, reqAssignment: false,
          lesson: {
            title: "Message Queues & Async Processing",
            introduction: "A message queue is a system where producers send messages and consumers process them asynchronously. Instead of handling everything in the HTTP request (which blocks the response), heavy tasks (sending emails, processing images, generating reports) are pushed to a queue and processed in the background.",
            simpleExplanation: "A message queue is like a restaurant order ticket system. The waiter (API) writes the order (message) and pins it to the board (queue). The chef (consumer/worker) picks up tickets and cooks orders at their own pace. The waiter doesn't wait in the kitchen — they serve the next customer immediately.",
            whyItIsUsed: "Without queues: API processes an image upload (30 seconds) and the user waits. With queues: API accepts the upload (100ms), queues the processing, and responds immediately. The worker processes it in the background.",
            realWorldAnalogy: "Like a print queue. You click Print (produce message), the printer (consumer) processes jobs one by one, and you continue working without waiting by the printer.",
            syntax: "// Producer: send message\nawait queue.add('send-email', { to: 'user@example.com', subject: 'Welcome' });\n\n// Consumer: process message\nqueue.process('send-email', async (job) => {\n  await sendEmail(job.data.to, job.data.subject);\n});",
            explanation: "Key concepts:\n- Producer: creates and sends messages to the queue\n- Consumer (Worker): listens to the queue and processes messages\n- Broker: the queue system itself (RabbitMQ, Redis + BullMQ, AWS SQS)\n- Message acknowledgment: consumer confirms processing is complete\n- Dead letter queue (DLQ): failed messages go here for investigation\n\nDelivery guarantees:\n- At-most-once: message may be lost, never duplicated\n- At-least-once: message delivered at least once, may be duplicated\n- Exactly-once: most difficult, requires idempotent consumers\n\nCommon use cases:\n- Email/notification sending\n- Image/video processing\n- PDF generation\n- Data pipeline processing\n- Order processing in e-commerce",
            examples: "User registers → API saves user to DB and responds '201 Created' → Queues 'send-welcome-email' message → Worker sends the email 5 seconds later without blocking the registration response.",
            codeExamples: "// Using BullMQ with Redis\nconst { Queue, Worker } = require('bullmq');\n\n// Producer (in API route)\nconst emailQueue = new Queue('emails');\napp.post('/register', async (req, res) => {\n  const user = await createUser(req.body);\n  await emailQueue.add('welcome', { email: user.email, name: user.name });\n  res.status(201).json(user); // respond immediately\n});\n\n// Consumer (separate process)\nconst worker = new Worker('emails', async (job) => {\n  if (job.name === 'welcome') {\n    await sendEmail(job.data.email, 'Welcome!', `Hi ${job.data.name}`);\n  }\n});",
            output: "POST /register → 201 (immediate, <100ms)\nBackground: welcome email sent 2-5 seconds later by worker",
            stepByStep: "1. Identify slow operations that don't need synchronous response.\n2. Choose a queue system (BullMQ for Node.js, RabbitMQ for multi-language).\n3. Create a producer in your API to add jobs.\n4. Create a worker process to consume and process jobs.\n5. Handle failures with retries and dead letter queues.\n6. Monitor queue length and processing times.",
            keyConcepts: "- Producer sends messages, consumer processes them\n- Asynchronous: producer doesn't wait for processing\n- Broker manages the queue (RabbitMQ, BullMQ, SQS)\n- Dead letter queue for failed messages\n- Delivery guarantees: at-most/at-least/exactly-once\n- Decouple services for scalability",
            memoryTrick: "Queue = 'Do it later, but definitely do it.' Producer creates work, consumer does work, broker holds work.",
            commonMistakes: "1. Putting everything in a queue — only queue slow, non-urgent tasks.\n2. Not handling failures — failed messages disappear without DLQ.\n3. Non-idempotent consumers — duplicate messages cause duplicate emails.\n4. Not monitoring queue depth — growing queue means consumers can't keep up.",
            interviewPoints: "Q: When should you use a message queue? A: When an operation is slow, can happen asynchronously, and shouldn't block the user response. Examples: emails, image processing, report generation.\nQ: What is a dead letter queue? A: A separate queue where failed messages are sent after exhausting retry attempts, for debugging and reprocessing.",
            summary: "- Queues decouple production from consumption\n- Producer sends, consumer processes asynchronously\n- User gets fast response, heavy work happens in background\n- DLQ captures failed messages for investigation\n- Make consumers idempotent for at-least-once delivery\n- Use for: email, media processing, reports, notifications",
            notes: "BullMQ (Redis-backed) is the most popular queue for Node.js. RabbitMQ for polyglot environments.",
            resources: "[BullMQ Docs](https://docs.bullmq.io/)"
          },
          mcqs: [
            { question: "What is the main benefit of using a message queue?", optionA: "Faster database queries", optionB: "Heavy processing happens asynchronously without blocking the user response", optionC: "Reduced code complexity", optionD: "Better security", correctAnswer: "B", explanation: "Queues let the API respond immediately while slow tasks (email, image processing) are processed in the background by workers.", difficulty: "EASY" },
            { question: "What is a dead letter queue?", optionA: "A queue for deleted messages", optionB: "A separate queue where messages go after failing all retry attempts", optionC: "A queue for priority messages", optionD: "A debug log", correctAnswer: "B", explanation: "DLQ captures messages that failed processing after exhausting retries, allowing investigation and manual reprocessing.", difficulty: "MEDIUM" },
            { question: "Why should queue consumers be idempotent?", optionA: "For better performance", optionB: "Messages may be delivered more than once; idempotent processing ensures no duplicate side effects", optionC: "It's required by the broker", optionD: "For security", correctAnswer: "B", explanation: "At-least-once delivery may send the same message twice. Idempotent consumers handle duplicates safely (e.g., checking if email was already sent).", difficulty: "HARD" }
          ],
          practice: null, assignment: null
        }
      ]
    }
  ],
  project: {
    title: "RESTful API with Auth & Caching",
    problemStatement: "Build a production-ready REST API for an e-commerce platform with JWT authentication, SQL database, Redis caching, and background job processing.",
    objectives: "Apply backend skills: Express routing, middleware, SQL queries, JWT auth, Redis caching, and message queues.",
    requirements: "JWT login/register, product CRUD with pagination, order creation with stock validation, Redis caching for product listings, background email on order creation.",
    technologies: "Node.js, Express, PostgreSQL/SQLite, Redis, BullMQ, JWT, bcrypt",
    tasks: "1. Design database schema (users, products, orders, order_items).\n2. Build auth system with JWT access/refresh tokens.\n3. Create product CRUD with pagination and filtering.\n4. Implement order creation with stock validation.\n5. Add Redis caching for product listings.\n6. Queue order confirmation emails.\n7. Write API documentation.",
    expectedOutput: "A fully functional e-commerce API with auth, caching, and async processing.",
    submissionRequirements: "GitHub repo with README, API documentation, and Postman collection."
  },
  assessment: {
    title: "Backend Development Assessment",
    description: "Test your knowledge of HTTP, Express, SQL, authentication, caching, and async processing.",
    passingPercentage: 70,
    questions: [
      { question: "What does a 401 HTTP status code mean?", optionA: "Bad Request", optionB: "Unauthorized — authentication required", optionC: "Forbidden", optionD: "Not Found", correctAnswer: "B", explanation: "401 means the client hasn't provided valid authentication credentials." },
      { question: "What does express.json() do?", optionA: "Sends JSON responses", optionB: "Parses incoming JSON request bodies into req.body", optionC: "Validates JSON", optionD: "Compresses JSON", correctAnswer: "B", explanation: "Built-in middleware that parses JSON bodies so they're accessible via req.body." },
      { question: "What is the leftmost prefix rule for composite indexes?", optionA: "Index column order doesn't matter", optionB: "Index on (A,B,C) helps queries on A, (A,B), or (A,B,C) — not B or C alone", optionC: "Only the first column is indexed", optionD: "Columns must be sorted left to right", correctAnswer: "B", explanation: "Composite indexes follow the leftmost prefix — they can satisfy queries that start from the leftmost column(s)." },
      { question: "Where should JWTs be stored for security?", optionA: "localStorage", optionB: "httpOnly secure cookies", optionC: "sessionStorage", optionD: "URL parameters", correctAnswer: "B", explanation: "httpOnly cookies are inaccessible to JavaScript, preventing XSS attacks from stealing the token." },
      { question: "What is cache-aside pattern?", optionA: "Always bypass cache", optionB: "Check cache first; on miss, query DB and store in cache", optionC: "Write to cache and DB simultaneously", optionD: "Only use cache, never DB", correctAnswer: "B", explanation: "Cache-aside: application checks cache first, queries database on miss, stores result in cache for future requests." },
      { question: "When should you use a message queue?", optionA: "For all database queries", optionB: "For slow tasks that can happen asynchronously without blocking the response", optionC: "For authentication", optionD: "For caching", correctAnswer: "B", explanation: "Queues are for tasks that are slow and don't need an immediate result — email sending, image processing, report generation." }
    ]
  }
},
{
  name: "Java Developer",
  slug: "java-developer",
  category: "Software Development",
  description: "Master Java programming from core syntax and OOP through collections, streams, Spring Boot, JDBC, and testing with JUnit.",
  difficulty: "MEDIUM",
  estimatedTime: "5 Months",
  skills: "Java, OOP, Collections, Streams, Spring Boot, JDBC, JUnit",
  stages: [
    {
      name: "Stage 1: Core Java",
      concepts: [
        {
          name: "Java Syntax & Data Types",
          slug: "java-syntax-data-types",
          reqPractice: true, reqAssignment: false,
          lesson: {
            title: "Java Syntax, Variables & Data Types",
            introduction: "Java is a statically typed, compiled language that runs on the JVM (Java Virtual Machine), making it platform-independent ('write once, run anywhere'). It has 8 primitive types for performance and wrapper classes for object-oriented features.",
            simpleExplanation: "Primitive types are like labeled boxes of fixed sizes — an int box holds 32 bits, a double box holds 64 bits. Wrapper classes (Integer, Double) put these boxes inside gift wrapping (objects) so they can be used with collections and generics.",
            whyItIsUsed: "Java powers 35% of enterprise applications, Android apps, and big data systems (Hadoop, Kafka). Its strong type system catches errors at compile time, and the JVM's garbage collection eliminates manual memory management.",
            realWorldAnalogy: "Primitive types are cash (fast, direct). Wrapper classes are checks (need processing but work in more places like bank deposits, which only accept checks/objects).",
            syntax: "// Primitives\nint age = 25;          // 32-bit integer\ndouble price = 9.99;   // 64-bit floating point\nboolean active = true;  // true or false\nchar grade = 'A';      // single character\n\n// Wrapper classes\nInteger count = 42;    // autoboxing: int → Integer\nString name = \"Alice\"; // String is a class, not primitive",
            explanation: "8 primitive types:\n- byte (8-bit), short (16-bit), int (32-bit), long (64-bit) — integers\n- float (32-bit), double (64-bit) — decimals\n- char (16-bit Unicode), boolean (true/false)\n\nString pool: Java interns string literals. String s1 = \"hello\" and String s2 = \"hello\" point to the same object in the pool. But new String(\"hello\") creates a separate object on the heap.\n\nType casting:\n- Widening (implicit): int → long → double (no data loss)\n- Narrowing (explicit): double → int requires cast: (int)3.14 = 3\n\nAutoboxing: Java automatically converts between primitives and wrappers. int → Integer (autoboxing), Integer → int (unboxing).",
            examples: "int x = 10; long y = x; // widening — automatic\ndouble d = 3.14; int i = (int)d; // narrowing — manual cast, i = 3\nInteger boxed = 42; int unboxed = boxed; // autoboxing/unboxing",
            codeExamples: "public class DataTypes {\n  public static void main(String[] args) {\n    // Primitives\n    int age = 25;\n    double salary = 75000.50;\n    boolean employed = true;\n    char initial = 'J';\n    \n    // String pool\n    String s1 = \"hello\";\n    String s2 = \"hello\";\n    System.out.println(s1 == s2);      // true (same pool object)\n    System.out.println(s1.equals(s2)); // true (content comparison)\n    \n    String s3 = new String(\"hello\");\n    System.out.println(s1 == s3);      // false (different objects)\n    System.out.println(s1.equals(s3)); // true (same content)\n  }\n}",
            output: "true\ntrue\nfalse\ntrue",
            stepByStep: "1. Choose int for whole numbers, double for decimals.\n2. Use String for text (it's a class, not a primitive).\n3. Compare Strings with .equals(), not ==.\n4. Use wrapper classes (Integer, Double) with collections.\n5. Be aware of autoboxing performance in tight loops.\n6. Use final for constants: final int MAX = 100;",
            keyConcepts: "- 8 primitive types: byte, short, int, long, float, double, char, boolean\n- String pool: literals share objects\n- == compares references, .equals() compares content\n- Autoboxing: int ↔ Integer automatic conversion\n- Widening is implicit, narrowing requires explicit cast\n- final makes variables constant",
            memoryTrick: "Primitives by size: 'Byte Short Int Long Float Double' — BSILFD, like 'Be Sure I'll Learn From Dedication'.",
            commonMistakes: "1. Comparing Strings with == instead of .equals() — compares references, not content.\n2. Using float for money — floating point precision errors. Use BigDecimal.\n3. Integer overflow: int max is 2,147,483,647. Adding 1 wraps to negative.\n4. Null pointer with unboxing: Integer x = null; int y = x; → NullPointerException.",
            interviewPoints: "Q: Why does String s1 == s2 return true for literals? A: Java's String pool — literals with the same content point to the same object.\nQ: What is autoboxing? A: Automatic conversion between primitives and their wrapper classes (int ↔ Integer).",
            summary: "- Java has 8 primitive types + wrapper classes\n- String uses .equals() for content comparison\n- String pool reuses literal objects\n- Autoboxing: automatic primitive ↔ wrapper conversion\n- Widening is implicit, narrowing needs explicit cast\n- Use BigDecimal for precise decimal math",
            notes: "Java 10+ supports var for local variable type inference: var list = new ArrayList<String>();",
            resources: "[Oracle Java Tutorials](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/)"
          },
          mcqs: [
            { question: "Why should you use .equals() instead of == to compare Strings?", optionA: ".equals() is faster", optionB: "== compares object references, .equals() compares actual content", optionC: "== doesn't work with Strings", optionD: "They are the same", correctAnswer: "B", explanation: "== checks if two variables point to the same object in memory. .equals() checks if the content is the same.", difficulty: "EASY" },
            { question: "What is autoboxing in Java?", optionA: "Automatic type casting", optionB: "Automatic conversion between primitive types (int) and wrapper classes (Integer)", optionC: "Automatic garbage collection", optionD: "Automatic string formatting", correctAnswer: "B", explanation: "Autoboxing: int → Integer. Unboxing: Integer → int. Java does this automatically when needed.", difficulty: "MEDIUM" },
            { question: "What happens with: Integer x = null; int y = x;?", optionA: "y becomes 0", optionB: "Compilation error", optionC: "NullPointerException at runtime during unboxing", optionD: "y becomes null", correctAnswer: "C", explanation: "Unboxing null throws NullPointerException because there's no int value to extract from null.", difficulty: "HARD" }
          ],
          practice: { title: "Java Type Converter", description: "Write a Java program that takes a numeric string, converts it to different types (int, double, long), handles NumberFormatException, and demonstrates widening/narrowing casts.", difficulty: "EASY", topic: "Java Data Types", input: "String number input", output: "Converted values and type information", examples: "\"42\" → int:42, double:42.0, long:42L", expectedBehavior: "Proper type conversion with error handling", constraints: "Handle invalid input gracefully", sourceType: "NATIVE", isLeetCode: false },
          assignment: null
        },
        {
          name: "Control Flow & Loops",
          slug: "java-control-flow",
          reqPractice: true, reqAssignment: false,
          lesson: {
            title: "Java Control Flow & Loops",
            introduction: "Control flow determines which code runs based on conditions (if-else, switch) and how many times code repeats (for, while, do-while). Java's enhanced for-each loop simplifies iteration over arrays and collections.",
            simpleExplanation: "If-else is like a traffic light: green (if) → go, yellow (else if) → slow down, red (else) → stop. Loops are like running laps: for = 'run exactly 10 laps', while = 'run until you're tired', do-while = 'run at least 1 lap, then check if tired'.",
            whyItIsUsed: "Every program needs decisions and repetition. Choosing the right loop type makes code clearer: for when you know the count, while when you have a condition, for-each when iterating a collection.",
            realWorldAnalogy: "Switch is like a vending machine: press button A1 (case 'A1') → dispense chips, B2 → dispense soda. If no button matches → show error message (default).",
            syntax: "// If-else\nif (score >= 90) grade = 'A';\nelse if (score >= 80) grade = 'B';\nelse grade = 'C';\n\n// Switch\nswitch (day) {\n  case \"MON\": case \"TUE\": type = \"Weekday\"; break;\n  case \"SAT\": type = \"Weekend\"; break;\n  default: type = \"Unknown\";\n}\n\n// Loops\nfor (int i = 0; i < 10; i++) { ... }\nwhile (condition) { ... }\nfor (String item : list) { ... } // enhanced for-each",
            explanation: "If-else chain: Evaluates conditions top-down, executes the first true block.\n\nSwitch: Compares a value against constants. Needs 'break' to prevent fall-through (executing subsequent cases). Java 14+ has switch expressions: var result = switch(x) { case 1 -> \"one\"; default -> \"other\"; };\n\nFor loop: for(init; condition; update) — use when iteration count is known.\nWhile: while(condition) — use when termination depends on a condition, not a counter.\nDo-while: do { ... } while(condition) — executes at least once.\nFor-each: for(Type item : collection) — simplest way to iterate arrays/lists.\n\nBreak: exits the loop entirely.\nContinue: skips to the next iteration.",
            examples: "For: print numbers 1 to 10.\nWhile: read user input until they type 'quit'.\nDo-while: show menu at least once, repeat until user selects Exit.\nFor-each: print all names in an ArrayList.",
            codeExamples: "// Find the first even number in an array\nint[] nums = {3, 7, 4, 9, 2};\nint firstEven = -1;\nfor (int n : nums) {\n  if (n % 2 == 0) {\n    firstEven = n;\n    break; // stop searching\n  }\n}\nSystem.out.println(\"First even: \" + firstEven); // 4\n\n// Skip odd numbers\nfor (int i = 1; i <= 10; i++) {\n  if (i % 2 != 0) continue;\n  System.out.print(i + \" \"); // 2 4 6 8 10\n}",
            output: "First even: 4\n2 4 6 8 10",
            stepByStep: "1. Use if-else for simple conditions.\n2. Use switch for multiple discrete values.\n3. Use for when you know the iteration count.\n4. Use while when the condition is dynamic.\n5. Use for-each for collections (simplest, no index bugs).\n6. Use break to exit early, continue to skip iterations.",
            keyConcepts: "- If/else if/else for branching\n- Switch for multiple value matching (need break!)\n- For: known iteration count\n- While: condition-based loop\n- For-each: iterate collections without index\n- Break exits, continue skips",
            memoryTrick: "Loop choice: For = Fixed count, While = Watch condition, For-each = For collections.",
            commonMistakes: "1. Missing break in switch — causes fall-through to the next case.\n2. Infinite loop: while(true) without a break condition.\n3. Off-by-one: for(i=0; i<=10) iterates 11 times, not 10.\n4. Modifying a collection while iterating with for-each — ConcurrentModificationException.",
            interviewPoints: "Q: Difference between while and do-while? A: while checks the condition first (may never execute). do-while executes at least once, then checks.\nQ: What is switch fall-through? A: Without break, execution continues into the next case. Sometimes intentional (grouping cases), usually a bug.",
            summary: "- If-else for conditional branching\n- Switch for multi-value matching (remember break)\n- For: known count, while: condition, for-each: collections\n- Break exits the loop, continue skips to next iteration\n- Avoid modifying collections during for-each iteration",
            notes: "Java 14+ switch expressions eliminate break: case 1 -> \"one\"; (arrow syntax, no fall-through).",
            resources: "[Java Control Flow](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/flow.html)"
          },
          mcqs: [
            { question: "What happens if you omit 'break' in a switch case?", optionA: "Compilation error", optionB: "Execution falls through to the next case(s) until a break is found", optionC: "Only the matching case runs", optionD: "The default case runs", correctAnswer: "B", explanation: "Without break, Java continues executing subsequent cases regardless of their values. This is called fall-through.", difficulty: "EASY" },
            { question: "When should you use a for-each loop instead of a regular for loop?", optionA: "When you need the index", optionB: "When you only need to iterate through all elements without modifying the collection or needing the index", optionC: "When the collection is empty", optionD: "Never — for loops are always better", correctAnswer: "B", explanation: "For-each is cleaner and less error-prone when you just need each element. Use regular for when you need the index or want to modify elements.", difficulty: "MEDIUM" },
            { question: "What does 'continue' do inside a loop?", optionA: "Exits the loop", optionB: "Skips the rest of the current iteration and jumps to the next one", optionC: "Restarts the loop from the beginning", optionD: "Pauses execution", correctAnswer: "B", explanation: "continue skips the remaining code in the current iteration and moves to the next loop iteration. break exits the loop entirely.", difficulty: "EASY" }
          ],
          practice: { title: "FizzBuzz & Pattern Printing", description: "1. Print FizzBuzz (divisible by 3: Fizz, by 5: Buzz, both: FizzBuzz, else: number) for 1-100. 2. Print a right triangle of stars using nested loops.", difficulty: "EASY", topic: "Java Loops", input: "None", output: "FizzBuzz output and star triangle", examples: "1, 2, Fizz, 4, Buzz, Fizz, 7...", expectedBehavior: "Correct FizzBuzz and triangle pattern", constraints: "Use appropriate loop types", sourceType: "NATIVE", isLeetCode: false },
          assignment: null
        },
        {
          name: "OOP in Java",
          slug: "java-oop",
          reqPractice: true, reqAssignment: false,
          lesson: {
            title: "Object-Oriented Programming in Java",
            introduction: "Java is fundamentally object-oriented — everything lives inside a class. OOP organizes code around objects that encapsulate data (fields) and behavior (methods). The four pillars are Encapsulation, Inheritance, Polymorphism, and Abstraction.",
            simpleExplanation: "A class is a blueprint (like a car design). An object is a specific car built from that blueprint. Encapsulation locks the engine (private fields) — you use the steering wheel and pedals (public methods). Inheritance lets a SportsCar reuse Car's features. Polymorphism means drive() works differently for a Car vs a Truck.",
            whyItIsUsed: "OOP enables code reuse (inheritance), controlled access (encapsulation), flexible behavior (polymorphism), and clean abstractions. Java's type system catches errors at compile time — if an interface requires method X, every implementation must provide it.",
            realWorldAnalogy: "Interfaces are like job contracts: 'You must implement talk() and listen().' Any class that signs the contract (implements the interface) must provide those behaviors, regardless of how.",
            syntax: "public class Animal {\n  private String name;\n  public Animal(String name) { this.name = name; }\n  public void speak() { System.out.println(name + \" makes a sound\"); }\n}\n\npublic class Dog extends Animal {\n  public Dog(String name) { super(name); }\n  @Override\n  public void speak() { System.out.println(getName() + \" barks\"); }\n}",
            explanation: "Encapsulation: Private fields + public getters/setters. Controls access and validates data.\n\nInheritance: extends creates a child class that inherits parent fields/methods. Java supports single class inheritance only. Use super() to call parent constructor.\n\nPolymorphism: A parent reference can hold a child object. Animal a = new Dog(); a.speak() calls Dog's speak(). The actual method called depends on the object type, not the reference type.\n\nAbstraction:\n- Abstract class: Can have abstract methods (no body) and concrete methods. Cannot be instantiated. Use when classes share implementation.\n- Interface: All methods are abstract (before Java 8). A class can implement multiple interfaces. Use for defining contracts.\n\nJava 8+ interfaces can have default methods (with body) and static methods.",
            examples: "Interface: Comparable<T> requires compareTo(T other). Any class implementing it can be sorted.\nAbstract class: Shape with abstract area() — Circle and Rectangle provide their own implementations.",
            codeExamples: "interface Drawable {\n  void draw();\n  default String getType() { return \"Shape\"; }\n}\n\nabstract class Shape implements Drawable {\n  protected String color;\n  public Shape(String color) { this.color = color; }\n  abstract double area();\n}\n\nclass Circle extends Shape {\n  private double radius;\n  public Circle(String color, double r) { super(color); this.radius = r; }\n  @Override double area() { return Math.PI * radius * radius; }\n  @Override public void draw() { System.out.println(\"Drawing \" + color + \" circle\"); }\n}\n\n// Polymorphism\nShape s = new Circle(\"red\", 5);\nSystem.out.println(s.area()); // 78.54",
            output: "78.53981633974483",
            stepByStep: "1. Encapsulate: make fields private, provide getters/setters.\n2. Identify shared behavior → create parent class or interface.\n3. Use inheritance for 'is-a' relationships (Dog is-a Animal).\n4. Use interfaces for capabilities (Dog implements Trainable).\n5. Override methods with @Override annotation.\n6. Prefer composition over inheritance when possible.",
            keyConcepts: "- Class: blueprint. Object: instance.\n- Encapsulation: private fields + public methods\n- Inheritance: extends for code reuse\n- Polymorphism: parent reference, child behavior\n- Interface: contract for capabilities\n- Abstract class: partial implementation",
            memoryTrick: "OOP pillars: A PIE — Abstraction, Polymorphism, Inheritance, Encapsulation.",
            commonMistakes: "1. Making fields public — breaks encapsulation.\n2. Deep inheritance hierarchies (5+ levels) — prefer composition.\n3. Forgetting @Override — typos create new methods instead of overriding.\n4. Using == to compare objects — compares references, not content (use .equals()).",
            interviewPoints: "Q: Abstract class vs interface? A: Abstract class can have state (fields) and partial implementation. Interface defines a contract. A class can implement multiple interfaces but extend only one class.\nQ: What is polymorphism? A: A parent reference holding a child object calls the child's overridden method at runtime.",
            summary: "- Encapsulation: private data, public API\n- Inheritance: code reuse via extends\n- Polymorphism: dynamic method dispatch\n- Interface: capability contracts, multiple implementation\n- Abstract class: partial implementation, single inheritance\n- Favor composition over deep inheritance",
            notes: "Java records (Java 16+) provide immutable data classes: record Point(int x, int y) {} — auto-generates constructor, getters, equals, hashCode, toString.",
            resources: "[Java OOP Tutorial](https://docs.oracle.com/javase/tutorial/java/concepts/)"
          },
          mcqs: [
            { question: "What is the difference between an abstract class and an interface?", optionA: "No difference", optionB: "Abstract class can have state and partial implementation; interface defines contracts. A class can implement multiple interfaces but extend only one class.", optionC: "Interfaces are faster", optionD: "Abstract classes can't have methods", correctAnswer: "B", explanation: "Abstract classes support fields, constructors, and concrete methods. Interfaces define contracts (methods to implement). Java supports multiple interfaces but single class inheritance.", difficulty: "MEDIUM" },
            { question: "What is polymorphism in Java?", optionA: "Having multiple constructors", optionB: "A parent-type reference calling the child's overridden method at runtime", optionC: "Using multiple interfaces", optionD: "Method overloading only", correctAnswer: "B", explanation: "Animal a = new Dog(); a.speak() calls Dog's speak() — the JVM determines the actual method at runtime based on the object type.", difficulty: "MEDIUM" },
            { question: "Why should you use @Override annotation?", optionA: "It's required by Java", optionB: "It tells the compiler to verify you're actually overriding a parent method — catches typos", optionC: "It makes the method faster", optionD: "It prevents the method from being called", correctAnswer: "B", explanation: "Without @Override, a typo creates a new method instead of overriding. The annotation causes a compile error if the parent method doesn't exist.", difficulty: "EASY" }
          ],
          practice: { title: "Shape Hierarchy", description: "Create an abstract Shape class with abstract area() and perimeter() methods. Implement Circle, Rectangle, and Triangle subclasses. Use polymorphism to calculate total area of a Shape array.", difficulty: "MEDIUM", topic: "Java OOP", input: "Array of different shapes", output: "Individual and total areas", examples: "Circle(5).area() → 78.54", expectedBehavior: "Polymorphic method dispatch calculates correct areas", constraints: "Use abstract class, @Override, proper encapsulation", sourceType: "NATIVE", isLeetCode: false },
          assignment: null
        }
      ]
    },
    {
      name: "Stage 2: Advanced Java",
      concepts: [
        {
          name: "Collections Framework",
          slug: "java-collections",
          reqPractice: true, reqAssignment: false,
          lesson: {
            title: "Java Collections Framework",
            introduction: "The Collections Framework provides data structures and algorithms for storing, retrieving, and manipulating groups of objects. Core interfaces: List (ordered, allows duplicates), Set (unique elements), Map (key-value pairs), Queue (FIFO).",
            simpleExplanation: "ArrayList is like a numbered parking lot — cars have positions (indexes), you can find car #5 instantly. LinkedList is like a train — each car knows the next one, easy to add/remove carriages but finding car #500 means walking from car #1. HashMap is like a phone book — look up a name (key), get the number (value) instantly.",
            whyItIsUsed: "Choosing the right collection affects performance dramatically. ArrayList.get(i) is O(1) but add(0, item) is O(n). LinkedList.add(0, item) is O(1) but get(i) is O(n). HashMap gives O(1) lookups by key.",
            realWorldAnalogy: "HashSet is like a guest list at a club — either you're on it or not (unique), and checking is instant. TreeSet is like a sorted guest list — names are always in alphabetical order.",
            syntax: "List<String> list = new ArrayList<>();\nlist.add(\"Alice\"); list.get(0);\n\nMap<String, Integer> map = new HashMap<>();\nmap.put(\"age\", 25); map.get(\"age\");\n\nSet<String> set = new HashSet<>();\nset.add(\"Alice\"); set.contains(\"Alice\");",
            explanation: "ArrayList vs LinkedList:\n- ArrayList: backed by array. O(1) random access, O(n) insert/delete in middle. Best for reading.\n- LinkedList: doubly-linked nodes. O(1) insert/delete at ends, O(n) random access. Best for frequent adds/removes.\n\nHashMap internals: Computes hash of key → maps to bucket index → stores entry. O(1) average for put/get/remove. Handles collisions with linked lists (Java 8+: tree after 8 collisions).\n\nTreeMap: Sorted by keys (Red-Black tree). O(log n) operations. Use when you need sorted keys.\n\nHashSet: Uses HashMap internally (key=element, value=dummy). O(1) add/contains/remove.\nTreeSet: Sorted unique elements. O(log n) operations.\n\nIterator: Safe way to traverse and remove elements. for-each uses Iterator internally.",
            examples: "Count word frequency: HashMap<String, Integer> — key=word, value=count.\nRemove duplicates: new ArrayList<>(new HashSet<>(listWithDups)).\nSorted unique names: TreeSet<String>.",
            codeExamples: "// Word frequency counter\nString[] words = {\"apple\", \"banana\", \"apple\", \"cherry\", \"banana\", \"apple\"};\nMap<String, Integer> freq = new HashMap<>();\nfor (String w : words) {\n  freq.put(w, freq.getOrDefault(w, 0) + 1);\n}\nSystem.out.println(freq); // {apple=3, banana=2, cherry=1}\n\n// Remove duplicates preserving order\nList<Integer> nums = Arrays.asList(3, 1, 2, 3, 1, 4);\nList<Integer> unique = new ArrayList<>(new LinkedHashSet<>(nums));\nSystem.out.println(unique); // [3, 1, 2, 4]",
            output: "{apple=3, banana=2, cherry=1}\n[3, 1, 2, 4]",
            stepByStep: "1. Need ordered elements with index access → ArrayList.\n2. Need unique elements → HashSet (unordered) or TreeSet (sorted).\n3. Need key-value lookup → HashMap (unordered) or TreeMap (sorted keys).\n4. Need FIFO processing → LinkedList as Queue.\n5. Always use interface type: List<> not ArrayList<>.\n6. Use generics: List<String> not raw List.",
            keyConcepts: "- List: ordered, indexed, allows duplicates\n- Set: unique elements, no duplicates\n- Map: key-value pairs, unique keys\n- ArrayList: O(1) access, O(n) insert\n- HashMap: O(1) put/get by key\n- TreeMap/TreeSet: sorted, O(log n)",
            memoryTrick: "Collection choice: 'Need order? List. Need unique? Set. Need lookup? Map.'",
            commonMistakes: "1. Using ArrayList for frequent inserts at position 0 — O(n) each time.\n2. Using mutable objects as HashMap keys — if the object changes, the hash changes and the entry is lost.\n3. Not using generics — raw types lose type safety.\n4. ConcurrentModificationException: modifying a list while iterating with for-each.",
            interviewPoints: "Q: ArrayList vs LinkedList? A: ArrayList for random access (O(1) get), LinkedList for frequent inserts/deletes at ends (O(1)).\nQ: How does HashMap work? A: Hashes the key to find a bucket, stores entry there. O(1) average. Handles collisions with chaining.",
            summary: "- List (ArrayList): ordered, indexed access\n- Set (HashSet): unique elements, fast contains\n- Map (HashMap): key-value pairs, fast lookup\n- Choose based on access pattern\n- Use generics for type safety\n- Declare with interface type: List<> not ArrayList<>",
            notes: "Java 9+: List.of(), Set.of(), Map.of() create immutable collections.",
            resources: "[Java Collections Tutorial](https://docs.oracle.com/javase/tutorial/collections/)"
          },
          mcqs: [
            { question: "What is the time complexity of ArrayList.get(index)?", optionA: "O(n)", optionB: "O(1)", optionC: "O(log n)", optionD: "O(n²)", correctAnswer: "B", explanation: "ArrayList is backed by an array. Array access by index is O(1) — direct calculation of memory address.", difficulty: "EASY" },
            { question: "How does HashMap handle collisions?", optionA: "It overwrites the existing value", optionB: "It stores colliding entries in a linked list (or tree for 8+) at the same bucket", optionC: "It throws an exception", optionD: "It resizes immediately", correctAnswer: "B", explanation: "Multiple keys can hash to the same bucket. Java stores them as a linked list, converting to a balanced tree when the list exceeds 8 entries.", difficulty: "HARD" },
            { question: "How do you remove duplicates from a List while preserving order?", optionA: "new ArrayList<>(new HashSet<>(list))", optionB: "new ArrayList<>(new LinkedHashSet<>(list))", optionC: "list.distinct()", optionD: "Collections.unique(list)", correctAnswer: "B", explanation: "LinkedHashSet maintains insertion order while removing duplicates. HashSet doesn't preserve order.", difficulty: "MEDIUM" }
          ],
          practice: { title: "Collection Operations", description: "Implement: 1) Word frequency counter using HashMap. 2) Remove duplicates preserving order. 3) Find the top 3 most frequent words using sorting.", difficulty: "MEDIUM", topic: "Java Collections", input: "Array of strings/words", output: "Frequency map, deduplicated list, top 3 words", examples: "[\"a\",\"b\",\"a\"] → {a=2, b=1}", expectedBehavior: "Correct use of HashMap, LinkedHashSet, and sorting", constraints: "Use generics and interface types", sourceType: "NATIVE", isLeetCode: false },
          assignment: null
        },
        {
          name: "Exception Handling",
          slug: "java-exceptions",
          reqPractice: false, reqAssignment: false,
          lesson: {
            title: "Java Exception Handling",
            introduction: "Java's exception system separates error-handling code from normal flow using try-catch-finally blocks. Exceptions are objects in a class hierarchy: Throwable → Error (JVM errors) and Exception (application errors). Checked exceptions must be declared or caught; unchecked exceptions (RuntimeException) don't.",
            simpleExplanation: "Exceptions are like safety nets in a circus. The performer (code) tries a risky act (try). If they fall (exception), the net catches them (catch). Whether they fall or not, the ring is cleaned up afterward (finally).",
            whyItIsUsed: "Without exceptions, error codes spread through every function return. Exceptions separate the happy path from error handling, making both cleaner and ensuring errors aren't silently ignored.",
            realWorldAnalogy: "Checked exceptions are like mandatory insurance — the law (compiler) forces you to handle them. Unchecked exceptions are like unexpected accidents — they can happen but you're not forced to prepare for each one.",
            syntax: "try {\n  int result = 10 / 0;\n} catch (ArithmeticException e) {\n  System.out.println(\"Can't divide by zero: \" + e.getMessage());\n} finally {\n  System.out.println(\"Always runs\");\n}",
            explanation: "Checked vs Unchecked:\n- Checked (compile-time): IOException, SQLException. Must be caught or declared with 'throws'. Represents recoverable conditions.\n- Unchecked (runtime): NullPointerException, ArrayIndexOutOfBoundsException, ArithmeticException. Not required to catch. Represents programming bugs.\n\ntry-with-resources (Java 7+): Automatically closes resources implementing AutoCloseable:\ntry (BufferedReader br = new BufferedReader(new FileReader(\"file.txt\"))) {\n  // br is automatically closed after this block\n}\n\nCustom exceptions:\nclass InsufficientFundsException extends Exception {\n  public InsufficientFundsException(String msg) { super(msg); }\n}\n\nthrows: Declares that a method may throw a checked exception.\nthrow: Actually throws an exception object.",
            examples: "Checked: FileReader throws FileNotFoundException — must catch or declare throws.\nUnchecked: arr[10] on a 5-element array — ArrayIndexOutOfBoundsException at runtime.",
            codeExamples: "// Custom exception with try-with-resources\nclass InsufficientFundsException extends Exception {\n  private double amount;\n  public InsufficientFundsException(double amount) {\n    super(\"Insufficient funds. Short by: $\" + amount);\n    this.amount = amount;\n  }\n}\n\npublic void withdraw(double amount) throws InsufficientFundsException {\n  if (amount > balance) throw new InsufficientFundsException(amount - balance);\n  balance -= amount;\n}",
            output: "InsufficientFundsException: Insufficient funds. Short by: $50.0",
            stepByStep: "1. Wrap risky code in try block.\n2. Catch specific exceptions (most specific first).\n3. Use finally for cleanup (or try-with-resources).\n4. Create custom exceptions for business logic errors.\n5. Declare checked exceptions with throws in method signature.\n6. Never catch and silently ignore — at least log the error.",
            keyConcepts: "- Checked: must catch or declare (IOException)\n- Unchecked: RuntimeException subclasses (NPE, AIOOBE)\n- try-catch-finally: handle and clean up\n- try-with-resources: auto-close resources\n- Custom exceptions for business errors\n- throws = declaration, throw = action",
            memoryTrick: "Checked = Compiler checks. Unchecked = happens at runtime. throws = contract, throw = action.",
            commonMistakes: "1. Catching Exception (too broad) — hides specific bugs.\n2. Empty catch blocks — silently swallowing errors.\n3. Using exceptions for control flow (e.g., catching NPE instead of null check).\n4. Not closing resources — memory/connection leaks. Use try-with-resources.",
            interviewPoints: "Q: Checked vs unchecked exceptions? A: Checked must be handled at compile time (IOException). Unchecked are runtime errors (NullPointerException). Checked = recoverable, Unchecked = bugs.\nQ: When to create custom exceptions? A: For business-specific error conditions that don't map to existing exception types.",
            summary: "- Checked exceptions: compile-time, must handle\n- Unchecked: runtime, programming errors\n- try-catch-finally for error handling\n- try-with-resources auto-closes resources\n- Create custom exceptions for business logic\n- Never silently swallow exceptions",
            notes: "Java best practice: throw early, catch late. Throw as soon as error is detected, catch at the level that can handle it.",
            resources: "[Java Exception Tutorial](https://docs.oracle.com/javase/tutorial/essential/exceptions/)"
          },
          mcqs: [
            { question: "What is a checked exception?", optionA: "An exception checked at runtime", optionB: "An exception the compiler requires you to catch or declare with throws", optionC: "An exception that never occurs", optionD: "An exception from NullPointerException", correctAnswer: "B", explanation: "Checked exceptions (like IOException) must be handled in a catch block or declared in the method's throws clause. The compiler enforces this.", difficulty: "EASY" },
            { question: "What does try-with-resources do?", optionA: "Limits memory usage", optionB: "Automatically closes resources implementing AutoCloseable when the block exits", optionC: "Retries the operation", optionD: "Catches all exceptions", correctAnswer: "B", explanation: "Resources declared in try() are automatically closed after the block, even if an exception occurs. Replaces manual finally-close patterns.", difficulty: "MEDIUM" },
            { question: "Why should you avoid empty catch blocks?", optionA: "They cause compilation errors", optionB: "They silently swallow errors, making bugs invisible and undebuggable", optionC: "They slow down the program", optionD: "They cause memory leaks", correctAnswer: "B", explanation: "Empty catch blocks hide errors completely. The program continues with corrupted state, making the root cause impossible to trace.", difficulty: "EASY" }
          ],
          practice: null, assignment: null
        },
        {
          name: "Streams & Lambdas",
          slug: "java-streams-lambdas",
          reqPractice: true, reqAssignment: false,
          lesson: {
            title: "Java Streams & Lambda Expressions",
            introduction: "Lambda expressions (Java 8) provide a concise way to implement functional interfaces — single-method interfaces like Comparator, Runnable, and Predicate. Streams provide a functional pipeline for processing collections: filter, map, sort, collect — without mutating the original data.",
            simpleExplanation: "A lambda is shorthand for an anonymous class with one method. Instead of writing a whole Comparator class to sort names, you write: (a, b) -> a.compareTo(b). Streams are like an assembly line: raw materials (collection) go through stations (filter → map → sort) and come out as the final product (result).",
            whyItIsUsed: "Lambdas reduce boilerplate — a 5-line anonymous class becomes a 1-line lambda. Streams replace verbose for-loops with declarative pipelines that are more readable, parallelizable, and composable.",
            realWorldAnalogy: "A stream pipeline is like a coffee production line: beans arrive → filter out bad ones (filter) → roast them (map/transform) → sort by quality (sorted) → package (collect). Each station processes one bean at a time without storing intermediate results.",
            syntax: "// Lambda\nComparator<String> comp = (a, b) -> a.length() - b.length();\n\n// Stream pipeline\nList<String> result = names.stream()\n  .filter(n -> n.length() > 3)\n  .map(String::toUpperCase)\n  .sorted()\n  .collect(Collectors.toList());",
            explanation: "Lambda syntax: (parameters) -> expression or (parameters) -> { statements; return value; }\nFunctional interfaces: @FunctionalInterface — exactly one abstract method.\nBuilt-in: Predicate<T> (test), Function<T,R> (apply), Consumer<T> (accept), Supplier<T> (get).\n\nStream operations:\n- Intermediate (lazy, return Stream): filter, map, flatMap, sorted, distinct, limit, skip\n- Terminal (trigger execution): collect, forEach, count, reduce, findFirst, anyMatch\n\nMethod references: String::toUpperCase is shorthand for s -> s.toUpperCase()\n\nOptional: Container for potentially null values. Avoids NullPointerException.\nOptional.of(value), Optional.empty(), optional.orElse(default), optional.ifPresent(consumer).",
            examples: "Without streams: loop, if-check, add to new list, sort, return.\nWith streams: list.stream().filter().sorted().collect() — one pipeline.",
            codeExamples: "List<String> names = List.of(\"Alice\", \"Bob\", \"Charlie\", \"Dan\", \"Eve\");\n\n// Names longer than 3, uppercased, sorted\nList<String> result = names.stream()\n  .filter(n -> n.length() > 3)\n  .map(String::toUpperCase)\n  .sorted()\n  .collect(Collectors.toList());\n// [ALICE, CHARLIE]\n\n// Sum of even numbers\nint sum = IntStream.rangeClosed(1, 100)\n  .filter(n -> n % 2 == 0)\n  .sum();\n// 2550\n\n// Optional\nOptional<String> first = names.stream()\n  .filter(n -> n.startsWith(\"Z\"))\n  .findFirst();\nString name = first.orElse(\"Not found\"); // \"Not found\"",
            output: "[ALICE, CHARLIE]\n2550\nNot found",
            stepByStep: "1. Convert collection to stream: list.stream().\n2. Chain intermediate operations: filter, map, sorted.\n3. End with a terminal operation: collect, count, reduce.\n4. Use method references where possible: String::toUpperCase.\n5. Use Optional instead of null returns.\n6. Consider parallelStream() for large datasets.",
            keyConcepts: "- Lambda: (params) -> expression\n- Functional interfaces: one abstract method\n- Stream: filter → map → sort → collect\n- Intermediate ops are lazy, terminal ops trigger execution\n- Method reference: Class::method\n- Optional: safe null handling",
            memoryTrick: "Stream pipeline: Source → Intermediate (lazy) → Terminal (trigger). SIT — like 'sit and let the pipeline flow'.",
            commonMistakes: "1. Reusing a stream — streams can only be consumed once.\n2. Side effects in map/filter — streams should be pure (no mutation).\n3. Using .get() on Optional without checking — defeats the purpose.\n4. Forgetting that streams are lazy — nothing happens without a terminal operation.",
            interviewPoints: "Q: What is a functional interface? A: An interface with exactly one abstract method. Used as lambda targets. Examples: Predicate, Function, Consumer.\nQ: Stream vs loop? A: Streams are declarative, composable, and parallelizable. Loops are imperative and can mutate state. Streams are preferred for data transformation pipelines.",
            summary: "- Lambdas: concise anonymous function syntax\n- Streams: declarative data processing pipelines\n- filter/map/sorted: intermediate (lazy) operations\n- collect/count/reduce: terminal operations\n- Method references: String::toUpperCase\n- Optional: null-safe container",
            notes: "Parallel streams: list.parallelStream() processes elements concurrently. Only use for CPU-heavy operations on large datasets.",
            resources: "[Java Streams Tutorial](https://docs.oracle.com/javase/tutorial/collections/streams/)"
          },
          mcqs: [
            { question: "What is a lambda expression in Java?", optionA: "A class definition", optionB: "A concise way to implement a functional interface (single-method interface)", optionC: "A loop construct", optionD: "A type of exception", correctAnswer: "B", explanation: "Lambdas provide shorthand for implementing interfaces with one abstract method: (params) -> expression.", difficulty: "EASY" },
            { question: "Why are stream intermediate operations called 'lazy'?", optionA: "They run slowly", optionB: "They don't execute until a terminal operation is called", optionC: "They use less memory", optionD: "They skip elements", correctAnswer: "B", explanation: "filter(), map(), sorted() build up a pipeline but nothing processes until a terminal operation like collect() or count() triggers execution.", difficulty: "MEDIUM" },
            { question: "What does Optional.orElse(defaultValue) do?", optionA: "Throws an exception if empty", optionB: "Returns the contained value if present, otherwise returns defaultValue", optionC: "Wraps defaultValue in Optional", optionD: "Creates a new Optional", correctAnswer: "B", explanation: "orElse provides a fallback value when the Optional is empty, avoiding NullPointerException.", difficulty: "EASY" }
          ],
          practice: { title: "Stream Pipeline", description: "Given a list of Employee objects (name, department, salary), use streams to: 1) Find the highest-paid employee per department. 2) Calculate average salary. 3) Get names of employees earning above average, sorted alphabetically.", difficulty: "MEDIUM", topic: "Java Streams", input: "List<Employee>", output: "Highest per department, average, above-average names", examples: "employees.stream().filter(e -> e.getSalary() > avg)...", expectedBehavior: "Correct stream pipeline with groupingBy, averaging, filtering", constraints: "Use streams only — no for-loops", sourceType: "NATIVE", isLeetCode: false },
          assignment: null
        }
      ]
    },
    {
      name: "Stage 3: Java Ecosystem",
      concepts: [
        {
          name: "Spring Boot Basics",
          slug: "spring-boot-basics",
          reqPractice: false, reqAssignment: false,
          lesson: {
            title: "Spring Boot — Rapid Java Web Development",
            introduction: "Spring Boot is the most popular Java framework for building production-ready web applications and REST APIs. It provides auto-configuration, embedded servers (no WAR deployment), and opinionated defaults that eliminate boilerplate XML configuration.",
            simpleExplanation: "Spring Boot is like a pre-furnished apartment — you move in and start living (coding business logic) immediately. Regular Spring is like an empty house where you choose and install every fixture yourself (manual configuration).",
            whyItIsUsed: "Spring Boot dominates Java backend development. It handles dependency injection, web servers, database connectivity, security, and monitoring out of the box. 'Convention over configuration' means you write business logic, not XML files.",
            realWorldAnalogy: "Dependency injection is like a restaurant kitchen: the chef (class) doesn't buy ingredients — they're delivered (injected) by the supplier (Spring container). The chef just cooks (business logic).",
            syntax: "@RestController\n@RequestMapping(\"/api/users\")\npublic class UserController {\n  @Autowired private UserService userService;\n  \n  @GetMapping\n  public List<User> getAll() { return userService.findAll(); }\n  \n  @PostMapping\n  public User create(@RequestBody User user) { return userService.save(user); }\n}",
            explanation: "Key annotations:\n- @SpringBootApplication: Entry point — combines @Configuration, @EnableAutoConfiguration, @ComponentScan.\n- @RestController: Marks a class as a REST API controller (returns JSON by default).\n- @RequestMapping(\"/api\"): Base URL path for all routes in the class.\n- @GetMapping, @PostMapping, @PutMapping, @DeleteMapping: HTTP method handlers.\n- @Autowired: Dependency injection — Spring provides the instance.\n- @RequestBody: Deserializes JSON body into a Java object.\n- @PathVariable: Extracts value from URL path: @GetMapping(\"/{id}\").\n\nDependency Injection (DI): Instead of creating dependencies with 'new', Spring creates and injects them. This makes classes testable (inject mocks) and loosely coupled.\n\napplication.properties: Configuration file for port, database URL, logging level, etc.\n\nStarter dependencies: spring-boot-starter-web (web + Tomcat), spring-boot-starter-data-jpa (database ORM), spring-boot-starter-security (auth).",
            examples: "Create a Spring Boot project: start.spring.io → select dependencies → download → run. Embedded Tomcat starts on port 8080.\n\nGET /api/users → UserController.getAll() → UserService.findAll() → UserRepository.findAll() → returns JSON array.",
            codeExamples: "@Service\npublic class UserService {\n  @Autowired private UserRepository repo;\n  \n  public List<User> findAll() { return repo.findAll(); }\n  public User save(User user) { return repo.save(user); }\n  public User findById(Long id) {\n    return repo.findById(id)\n      .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));\n  }\n}\n\n// application.properties\n// server.port=8080\n// spring.datasource.url=jdbc:h2:mem:testdb",
            output: "Application starts: Tomcat started on port 8080\nGET /api/users → [{\"id\":1,\"name\":\"Alice\"}]",
            stepByStep: "1. Generate project at start.spring.io with needed starters.\n2. Create entity classes with @Entity.\n3. Create repositories extending JpaRepository.\n4. Create service classes with @Service.\n5. Create controllers with @RestController.\n6. Configure database in application.properties.\n7. Run with mvn spring-boot:run.",
            keyConcepts: "- @RestController: REST API endpoints\n- @Autowired: dependency injection\n- @GetMapping/@PostMapping: HTTP method mapping\n- @RequestBody: JSON deserialization\n- application.properties: configuration\n- Starter dependencies: auto-configured packages",
            memoryTrick: "Spring Boot layers: Controller (HTTP) → Service (logic) → Repository (database). CSR — like 'Customer Service Representative' — each layer serves the one above.",
            commonMistakes: "1. Putting business logic in controllers — use service layer.\n2. Not using constructor injection — @Autowired on fields is harder to test.\n3. Returning entities directly — expose DTOs to avoid leaking internal structure.\n4. Not handling exceptions — use @ControllerAdvice for global error handling.",
            interviewPoints: "Q: What is dependency injection? A: Instead of a class creating its dependencies, the framework provides (injects) them. Makes code testable and loosely coupled.\nQ: What is @SpringBootApplication? A: A meta-annotation combining @Configuration, @EnableAutoConfiguration, and @ComponentScan.",
            summary: "- Spring Boot: opinionated, auto-configured Java framework\n- @RestController for REST APIs\n- @Autowired for dependency injection\n- Controller → Service → Repository architecture\n- application.properties for configuration\n- Starters provide auto-configured dependencies",
            notes: "Use Spring Initializr (start.spring.io) to bootstrap projects with exactly the dependencies you need.",
            resources: "[Spring Boot Docs](https://spring.io/projects/spring-boot)"
          },
          mcqs: [
            { question: "What does @Autowired do in Spring?", optionA: "Creates a new object", optionB: "Tells Spring to automatically inject the required dependency", optionC: "Makes a field thread-safe", optionD: "Connects to a database", correctAnswer: "B", explanation: "@Autowired tells Spring's IoC container to find a matching bean and inject it, eliminating manual object creation.", difficulty: "EASY" },
            { question: "What is the purpose of @RestController?", optionA: "Marks a class for database access", optionB: "Combines @Controller and @ResponseBody — methods return JSON/data directly instead of view names", optionC: "Adds REST security", optionD: "Configures the application", correctAnswer: "B", explanation: "@RestController means every method's return value is serialized to JSON (or XML) and sent as the HTTP response body.", difficulty: "MEDIUM" },
            { question: "Which Spring Boot annotation maps HTTP GET requests to a method?", optionA: "@RequestMapping", optionB: "@GetMapping", optionC: "@Get", optionD: "@HttpGet", correctAnswer: "B", explanation: "@GetMapping is a shorthand for @RequestMapping(method = RequestMethod.GET). It maps HTTP GET requests to the annotated method.", difficulty: "EASY" }
          ],
          practice: null, assignment: null
        },
        {
          name: "JDBC & Database Access",
          slug: "jdbc-database-access",
          reqPractice: true, reqAssignment: false,
          lesson: {
            title: "JDBC — Java Database Connectivity",
            introduction: "JDBC is Java's standard API for connecting to relational databases. It provides interfaces for establishing connections, executing SQL statements, and processing results. While ORMs like Hibernate abstract JDBC, understanding it is essential for debugging, performance tuning, and complex queries.",
            simpleExplanation: "JDBC is like making a phone call to a database. You dial the number (connection URL), verify your identity (username/password), ask your question (SQL query), listen to the answer (ResultSet), and hang up (close connection).",
            whyItIsUsed: "JDBC is the foundation of all Java database access — even Hibernate and Spring Data JPA use JDBC underneath. Understanding it helps debug ORM-generated queries, optimize performance, and handle cases where ORMs are too heavy.",
            realWorldAnalogy: "Like using a postal service: Connection = opening a mailbox, PreparedStatement = writing a letter with blanks to fill in, ResultSet = reading the reply letter line by line, Close = locking the mailbox.",
            syntax: "Connection conn = DriverManager.getConnection(url, user, pass);\nPreparedStatement ps = conn.prepareStatement(\"SELECT * FROM users WHERE id = ?\");\nps.setInt(1, userId);\nResultSet rs = ps.executeQuery();\nwhile (rs.next()) {\n  String name = rs.getString(\"name\");\n}",
            explanation: "JDBC workflow:\n1. Load driver (automatic in modern Java)\n2. Get Connection from DriverManager or connection pool\n3. Create PreparedStatement with parameterized SQL\n4. Set parameters: ps.setInt(1, value), ps.setString(2, name)\n5. Execute: executeQuery() for SELECT, executeUpdate() for INSERT/UPDATE/DELETE\n6. Process ResultSet (for queries)\n7. Close resources (use try-with-resources)\n\nPreparedStatement vs Statement:\n- PreparedStatement: parameterized queries with ? placeholders. PREVENTS SQL INJECTION.\n- Statement: raw SQL string concatenation. VULNERABLE to SQL injection. Never use for user input.\n\nConnection pooling (HikariCP): Creating connections is expensive (~50ms). Connection pools maintain reusable connections. HikariCP is the fastest Java pool.",
            examples: "SQL injection vulnerability:\nStatement: \"SELECT * FROM users WHERE name = '\" + userInput + \"'\"\nIf userInput = \"'; DROP TABLE users; --\" → deletes the table.\nPreparedStatement: \"SELECT * FROM users WHERE name = ?\" → safely parameterized.",
            codeExamples: "// Safe JDBC with try-with-resources\ntry (Connection conn = dataSource.getConnection();\n     PreparedStatement ps = conn.prepareStatement(\n       \"INSERT INTO users (name, email) VALUES (?, ?)\")) {\n  ps.setString(1, \"Alice\");\n  ps.setString(2, \"alice@example.com\");\n  int rows = ps.executeUpdate(); // returns affected row count\n  System.out.println(rows + \" row(s) inserted\");\n}\n\n// Query with ResultSet\ntry (PreparedStatement ps = conn.prepareStatement(\"SELECT * FROM users\");\n     ResultSet rs = ps.executeQuery()) {\n  while (rs.next()) {\n    System.out.println(rs.getInt(\"id\") + \": \" + rs.getString(\"name\"));\n  }\n}",
            output: "1 row(s) inserted\n1: Alice\n2: Bob",
            stepByStep: "1. Set up database and JDBC driver dependency.\n2. Configure connection URL, username, password.\n3. Use connection pool (HikariCP) — never create raw connections.\n4. Always use PreparedStatement with ? parameters.\n5. Use try-with-resources for auto-closing.\n6. Process ResultSet with rs.next() and rs.getXxx().",
            keyConcepts: "- Connection: link to database\n- PreparedStatement: parameterized SQL (prevents injection)\n- ResultSet: query results, iterated with next()\n- try-with-resources: auto-close connections\n- Connection pooling: reuse connections (HikariCP)\n- Never use Statement for user input",
            memoryTrick: "JDBC flow: Connect → Prepare → Execute → Process → Close. CPEPC — like 'Copy-Paste Every Piece Carefully'.",
            commonMistakes: "1. String concatenation in SQL — SQL injection vulnerability.\n2. Not closing connections — connection pool exhaustion.\n3. Not using connection pools — each connection takes ~50ms to create.\n4. ResultSet index starts at 1, not 0.",
            interviewPoints: "Q: Why use PreparedStatement over Statement? A: Prevents SQL injection by separating SQL logic from data. Also pre-compiled for better performance on repeated queries.\nQ: What is connection pooling? A: Maintaining a pool of reusable database connections to avoid the overhead of creating new ones for each request.",
            summary: "- JDBC: Java's standard database API\n- PreparedStatement: parameterized, injection-safe\n- ResultSet: iterate query results with next()\n- try-with-resources: auto-close all resources\n- Connection pooling (HikariCP) for performance\n- Never concatenate user input into SQL strings",
            notes: "Modern Java prefers Spring Data JPA or jOOQ over raw JDBC. But JDBC knowledge is essential for understanding what's underneath.",
            resources: "[JDBC Tutorial](https://docs.oracle.com/javase/tutorial/jdbc/)"
          },
          mcqs: [
            { question: "Why should you use PreparedStatement instead of Statement?", optionA: "It's faster to type", optionB: "It prevents SQL injection by separating SQL from data using parameterized queries", optionC: "It's required by Java", optionD: "It creates the table automatically", correctAnswer: "B", explanation: "PreparedStatement uses ? placeholders. User input is treated as data, never as SQL code, preventing injection attacks.", difficulty: "EASY" },
            { question: "What is connection pooling?", optionA: "Connecting to multiple databases", optionB: "Maintaining reusable database connections to avoid the overhead of creating new ones per request", optionC: "Pooling query results", optionD: "Sharing connections between JVMs", correctAnswer: "B", explanation: "Creating a connection takes ~50ms. A pool keeps connections open and reuses them, reducing overhead from ~50ms to <1ms per request.", difficulty: "MEDIUM" },
            { question: "What does ResultSet.next() do?", optionA: "Fetches the next query", optionB: "Moves the cursor to the next row and returns true if a row exists", optionC: "Closes the result set", optionD: "Skips the current row", correctAnswer: "B", explanation: "next() advances the cursor. Returns true if there's a row to process, false when all rows have been consumed.", difficulty: "EASY" }
          ],
          practice: { title: "JDBC CRUD Operations", description: "Build a Java class that performs CRUD operations on a 'products' table using PreparedStatement, connection pooling, and try-with-resources.", difficulty: "MEDIUM", topic: "JDBC", input: "Product data (name, price, quantity)", output: "CRUD operation results", examples: "insertProduct('Widget', 9.99, 100) → 1 row inserted", expectedBehavior: "Safe parameterized queries with proper resource management", constraints: "Use PreparedStatement only — no string concatenation", sourceType: "NATIVE", isLeetCode: false },
          assignment: null
        },
        {
          name: "JUnit Testing",
          slug: "junit-testing",
          reqPractice: false, reqAssignment: false,
          lesson: {
            title: "Unit Testing with JUnit & Mockito",
            introduction: "JUnit is Java's standard testing framework. Tests verify that individual units (methods/classes) behave correctly. Mockito creates mock objects that simulate dependencies, allowing you to test a class in isolation without a database, API, or file system.",
            simpleExplanation: "A unit test is like checking a single Lego brick before building. You verify each brick (method) works correctly on its own. Mockito creates fake Lego bricks (mocks) for the pieces you're not testing — so you can focus on one brick at a time.",
            whyItIsUsed: "Tests catch bugs before they reach production. They serve as documentation of expected behavior and enable safe refactoring — change the implementation and run tests to verify nothing broke. Mocking isolates the unit under test.",
            realWorldAnalogy: "Testing a car engine: You don't need the whole car. You mock the fuel supply (inject fake fuel), mock the exhaust system, and test if the engine turns. Mocks simulate the parts you're not testing.",
            syntax: "@Test\nvoid shouldAddNumbers() {\n  Calculator calc = new Calculator();\n  assertEquals(5, calc.add(2, 3));\n}\n\n@Test\nvoid shouldThrowOnDivideByZero() {\n  assertThrows(ArithmeticException.class, () -> calc.divide(10, 0));\n}",
            explanation: "JUnit 5 annotations:\n- @Test: marks a test method\n- @BeforeEach: runs before each test (setup)\n- @AfterEach: runs after each test (cleanup)\n- @DisplayName(\"description\"): readable test name\n- @ParameterizedTest + @ValueSource: run with different inputs\n\nAssertions:\n- assertEquals(expected, actual)\n- assertTrue(condition), assertFalse(condition)\n- assertThrows(Exception.class, () -> code)\n- assertNull, assertNotNull\n\nMockito:\n- @Mock: creates a mock object\n- @InjectMocks: injects mocks into the class under test\n- when(mock.method()).thenReturn(value): define mock behavior\n- verify(mock).method(): verify the mock was called\n\nArrange-Act-Assert: The standard test structure.\n1. Arrange: set up test data and mocks.\n2. Act: call the method under test.\n3. Assert: verify the result.",
            examples: "Testing UserService.findById:\n- Mock UserRepository to return a fake user when findById is called.\n- Call userService.findById(1).\n- Assert the returned user has the expected name.",
            codeExamples: "@ExtendWith(MockitoExtension.class)\nclass UserServiceTest {\n  @Mock UserRepository repo;\n  @InjectMocks UserService service;\n\n  @Test\n  void findById_returnsUser() {\n    // Arrange\n    User mockUser = new User(1L, \"Alice\");\n    when(repo.findById(1L)).thenReturn(Optional.of(mockUser));\n    \n    // Act\n    User result = service.findById(1L);\n    \n    // Assert\n    assertEquals(\"Alice\", result.getName());\n    verify(repo).findById(1L); // verify repo was called\n  }\n\n  @Test\n  void findById_throwsWhenNotFound() {\n    when(repo.findById(99L)).thenReturn(Optional.empty());\n    assertThrows(NotFoundException.class, () -> service.findById(99L));\n  }\n}",
            output: "Tests passed: 2/2\n✓ findById_returnsUser\n✓ findById_throwsWhenNotFound",
            stepByStep: "1. Create test class: ClassNameTest.java.\n2. Annotate with @ExtendWith(MockitoExtension.class) for mocking.\n3. @Mock dependencies, @InjectMocks the class under test.\n4. Write @Test methods following Arrange-Act-Assert.\n5. Use when().thenReturn() to define mock behavior.\n6. Use verify() to check interactions.\n7. Run: mvn test or gradle test.",
            keyConcepts: "- @Test marks test methods\n- assertEquals, assertThrows for verification\n- @Mock creates mock dependencies\n- @InjectMocks injects mocks\n- when().thenReturn() defines mock behavior\n- verify() checks mock was called\n- Arrange-Act-Assert pattern",
            memoryTrick: "Test structure: AAA — Arrange (setup), Act (call), Assert (verify). Simple as 'AAA batteries power your tests'.",
            commonMistakes: "1. Not using mocks — testing with real database/network makes tests slow and flaky.\n2. Testing implementation details — test behavior (output), not internal method calls.\n3. One assertion per test is ideal — makes failures clear.\n4. Not testing edge cases — null inputs, empty lists, boundary values.",
            interviewPoints: "Q: What is mocking? A: Creating fake objects that simulate real dependencies, allowing isolated unit testing.\nQ: Why test? A: Prevents regressions, documents behavior, enables safe refactoring, catches bugs early.",
            summary: "- JUnit: Java's testing framework\n- @Test, @BeforeEach, assertEquals, assertThrows\n- Mockito: mock dependencies for isolation\n- when().thenReturn() and verify()\n- Arrange-Act-Assert pattern\n- Test behavior, not implementation",
            notes: "Aim for 80%+ code coverage on business logic. 100% coverage doesn't mean bug-free.",
            resources: "[JUnit 5 User Guide](https://junit.org/junit5/docs/current/user-guide/)"
          },
          mcqs: [
            { question: "What does @Mock do in Mockito?", optionA: "Creates a real instance", optionB: "Creates a fake object that simulates a dependency's behavior", optionC: "Marks a test method", optionD: "Connects to a database", correctAnswer: "B", explanation: "@Mock creates a mock object. You define its behavior with when().thenReturn(). Real methods are not called.", difficulty: "EASY" },
            { question: "What is the purpose of when(mock.method()).thenReturn(value)?", optionA: "It calls the real method", optionB: "It defines what the mock should return when a specific method is called", optionC: "It verifies the method was called", optionD: "It creates a new mock", correctAnswer: "B", explanation: "when().thenReturn() stubs the mock: when this method is called, return this value. The real implementation is never called.", difficulty: "MEDIUM" },
            { question: "What does Arrange-Act-Assert mean?", optionA: "Three types of assertions", optionB: "Setup test data (Arrange), call the method (Act), verify the result (Assert)", optionC: "Three testing frameworks", optionD: "Test three methods at once", correctAnswer: "B", explanation: "AAA is the standard test structure: set up preconditions, execute the code under test, verify the outcome.", difficulty: "EASY" }
          ],
          practice: null, assignment: null
        }
      ]
    }
  ],
  project: {
    title: "Java Library Management System",
    problemStatement: "Build a library management REST API with Spring Boot, including book CRUD, member management, borrowing/returning with due dates, and fine calculation.",
    objectives: "Apply Java skills: OOP, collections, streams, Spring Boot, JDBC/JPA, and JUnit testing.",
    requirements: "Book and member CRUD, borrow/return with availability tracking, overdue fine calculation, search by title/author/genre, unit tests with Mockito.",
    technologies: "Java, Spring Boot, Spring Data JPA, H2/PostgreSQL, JUnit 5, Mockito",
    tasks: "1. Design entity classes (Book, Member, BorrowRecord).\n2. Create JPA repositories.\n3. Build service layer with business logic.\n4. Create REST controllers.\n5. Add validation and error handling.\n6. Write unit tests for service layer.\n7. Document API with Swagger.",
    expectedOutput: "A working library API where books can be browsed, borrowed, returned, with automatic fine calculation.",
    submissionRequirements: "GitHub repo with README, test coverage report, and API documentation."
  },
  assessment: {
    title: "Java Developer Assessment",
    description: "Test your Java knowledge from core syntax to Spring Boot.",
    passingPercentage: 70,
    questions: [
      { question: "Why compare Strings with .equals() not ==?", optionA: "Performance", optionB: "== compares references, .equals() compares content", optionC: "== is deprecated", optionD: "No difference", correctAnswer: "B", explanation: "== checks if two variables point to the same object. .equals() checks if the content is the same." },
      { question: "What is autoboxing?", optionA: "Automatic compilation", optionB: "Automatic conversion between primitives and wrapper classes (int ↔ Integer)", optionC: "Automatic testing", optionD: "Boxing classes", correctAnswer: "B", explanation: "Java automatically converts between primitives and their wrappers when needed." },
      { question: "What is the time complexity of HashMap.get()?", optionA: "O(n)", optionB: "O(1) average", optionC: "O(log n)", optionD: "O(n²)", correctAnswer: "B", explanation: "HashMap computes the hash, goes to the bucket, and returns the value. O(1) average case." },
      { question: "What prevents SQL injection in JDBC?", optionA: "Statement class", optionB: "PreparedStatement with parameterized queries", optionC: "Escaping quotes manually", optionD: "Connection pooling", correctAnswer: "B", explanation: "PreparedStatement separates SQL from data. User input is treated as data, never as SQL code." },
      { question: "What does @Autowired do?", optionA: "Connects to WiFi", optionB: "Tells Spring to inject the required dependency automatically", optionC: "Creates database tables", optionD: "Starts the web server", correctAnswer: "B", explanation: "Spring's DI container finds a matching bean and injects it into the annotated field/constructor." }
    ]
  }
},
{
  name: "Python Developer",
  slug: "python-developer",
  category: "Software Development",
  description: "Learn Python from fundamentals through OOP, data structures, file handling, APIs, and testing — the world's most versatile programming language.",
  difficulty: "EASY",
  estimatedTime: "4 Months",
  skills: "Python, Data Structures, OOP, File I/O, APIs, Testing",
  stages: [
    {
      name: "Stage 1: Python Foundations",
      concepts: [
        {
          name: "Python Syntax & Data Types",
          slug: "python-syntax-types",
          reqPractice: true, reqAssignment: false,
          lesson: {
            title: "Python Syntax, Variables & Types",
            introduction: "Python is a dynamically typed, interpreted language known for readable syntax — indentation defines code blocks instead of braces. It has five main scalar types (int, float, str, bool, None) and three main collection types (list, tuple, dict). Type hints (Python 3.5+) add optional static typing.",
            simpleExplanation: "Python reads like English pseudocode. You don't declare types — x = 42 makes x an integer, x = 'hello' makes it a string. Python figures it out. Indentation is mandatory — it tells Python which code belongs together, like how paragraph indents organize text.",
            whyItIsUsed: "Python is the #1 language for beginners, data science, ML, automation, and web backends. Its readable syntax reduces development time, and its massive ecosystem (200,000+ packages) has libraries for everything.",
            realWorldAnalogy: "Python's dynamic typing is like a universal shipping box — you put anything in (int, string, list) and the label (variable name) adjusts. Statically typed languages like Java are like custom-molded packaging — each item needs its own specific box.",
            syntax: "# Variables (no type declaration needed)\nname = \"Alice\"       # str\nage = 25             # int\nheight = 5.6         # float\nis_active = True     # bool\nnothing = None       # NoneType\n\n# Type checking\nprint(type(age))     # <class 'int'>\nprint(isinstance(age, int))  # True\n\n# f-strings (Python 3.6+)\nprint(f\"{name} is {age} years old\")",
            explanation: "Dynamic typing: Variables don't have fixed types. x = 5 then x = 'hello' is valid. type() returns the current type.\n\nPython types:\n- int: arbitrary precision (no overflow!). 2**100 works fine.\n- float: 64-bit IEEE 754. Use decimal.Decimal for money.\n- str: immutable Unicode strings. Single or double quotes.\n- bool: True/False (capitalized!). Subclass of int (True == 1).\n- None: null equivalent. Use 'is None' to check, not '== None'.\n\nf-strings: f\"Hello, {expression}\" — embed expressions in strings.\nMultiline strings: triple quotes \"\"\"multi\\nline\"\"\"\n\nType hints (optional): def greet(name: str) -> str: return f'Hi {name}'\nChecked by mypy, not enforced at runtime.",
            examples: "age = 25 → int. age = '25' → str. int('25') → 25. str(25) → '25'. type(True) → <class 'bool'>.",
            codeExamples: "# Dynamic typing\nx = 42\nprint(type(x))  # <class 'int'>\nx = \"hello\"\nprint(type(x))  # <class 'str'>\n\n# f-strings with expressions\nprice = 9.99\nqty = 3\nprint(f\"Total: ${price * qty:.2f}\")  # Total: $29.97\n\n# Type hints\ndef add(a: int, b: int) -> int:\n    return a + b\n\n# None check\nresult = None\nif result is None:\n    print(\"No result yet\")",
            output: "<class 'int'>\n<class 'str'>\nTotal: $29.97\nNo result yet",
            stepByStep: "1. No variable declaration — just assign: x = value.\n2. Use f-strings for formatted output.\n3. Check types with type() and isinstance().\n4. Use is None, not == None.\n5. Add type hints for documentation and IDE support.\n6. Use int() / str() / float() for type conversion.",
            keyConcepts: "- Dynamic typing: variables adapt to their value\n- int, float, str, bool, None\n- f-strings for formatted output\n- Indentation defines code blocks\n- isinstance() for type checking\n- Type hints are optional but recommended",
            memoryTrick: "Python booleans: True/False are capitalized (unlike most languages). True is literally 1, False is literally 0.",
            commonMistakes: "1. Using = instead of == in comparisons.\n2. Checking None with == instead of 'is': use 'if x is None'.\n3. Mutable default arguments: def f(lst=[]) shares the list across calls.\n4. Indentation errors — mixing tabs and spaces.",
            interviewPoints: "Q: Is Python strongly typed? A: Yes — strongly but dynamically typed. You can't add int + str (TypeError), but variables can change type.\nQ: Difference between is and ==? A: == compares values, 'is' compares identity (same object in memory). Use 'is' for None.",
            summary: "- Python: dynamically typed, indentation-based\n- Five scalar types: int, float, str, bool, None\n- f-strings for formatted strings\n- isinstance() for type checking\n- Use 'is' for None comparisons\n- Type hints for documentation",
            notes: "Python integers have unlimited precision. 2**1000 works without overflow.",
            resources: "[Python Tutorial](https://docs.python.org/3/tutorial/)"
          },
          mcqs: [
            { question: "How do you check if a variable is None in Python?", optionA: "if x == None", optionB: "if x is None", optionC: "if x.isNone()", optionD: "if None(x)", correctAnswer: "B", explanation: "'is' checks identity (same object). None is a singleton, so 'is None' is the correct Pythonic idiom.", difficulty: "EASY" },
            { question: "What does f\"{2+3}\" evaluate to?", optionA: "\"2+3\"", optionB: "\"5\"", optionC: "Error", optionD: "\"{5}\"", correctAnswer: "B", explanation: "f-strings evaluate expressions inside {}. The expression 2+3 evaluates to 5, which is converted to string \"5\".", difficulty: "EASY" },
            { question: "Is Python strongly or weakly typed?", optionA: "Weakly typed — allows implicit conversions", optionB: "Strongly typed — you can't add int + str without explicit conversion", optionC: "Not typed at all", optionD: "Statically typed", correctAnswer: "B", explanation: "Python is strongly typed: 5 + '3' raises TypeError. You must explicitly convert: 5 + int('3'). But it's dynamically typed: variables can change type.", difficulty: "MEDIUM" }
          ],
          practice: { title: "Python Type Explorer", description: "Write a program that takes user input, attempts to convert it to int, float, and bool, and prints the results with their types using f-strings.", difficulty: "EASY", topic: "Python Basics", input: "User input string", output: "Converted values with types", examples: "Input '42' → int: 42, float: 42.0", expectedBehavior: "Handles conversion errors gracefully", constraints: "Use try/except for error handling", sourceType: "NATIVE", isLeetCode: false },
          assignment: null
        },
        {
          name: "Functions & Decorators",
          slug: "python-functions-decorators",
          reqPractice: true, reqAssignment: false,
          lesson: {
            title: "Python Functions, *args/**kwargs & Decorators",
            introduction: "Functions in Python are first-class objects — they can be assigned to variables, passed as arguments, and returned from other functions. *args collects extra positional arguments, **kwargs collects keyword arguments. Decorators wrap functions to add behavior without modifying the original code.",
            simpleExplanation: "*args is like a backpack — stuff as many items (arguments) as you want. **kwargs is a labeled backpack — each item has a name tag. Decorators are like gift wrapping — they add something pretty (logging, timing) around the present (function) without changing the present itself.",
            whyItIsUsed: "*args/**kwargs make functions flexible — they accept any number of arguments. Decorators enable cross-cutting concerns (logging, authentication, caching, timing) without cluttering business logic. Flask routes are decorators (@app.route).",
            realWorldAnalogy: "A decorator is like a security checkpoint wrapper around a building entrance. The entrance (function) works the same, but the checkpoint (decorator) adds ID verification (auth check) or logging (visitor log) around it.",
            syntax: "def greet(name, *args, **kwargs):\n    print(f\"Hello {name}\")\n    for a in args: print(a)\n    for k, v in kwargs.items(): print(f\"{k}={v}\")\n\n@decorator\ndef my_function():\n    pass",
            explanation: "def: defines a function. Parameters can have default values: def f(x, y=10).\n\n*args: Collects extra positional arguments as a tuple.\n**kwargs: Collects extra keyword arguments as a dict.\nOrder in parameters: regular, *args, keyword-only, **kwargs.\n\nLambda: Anonymous single-expression function.\nsort_key = lambda x: x['age']\npeople.sort(key=lambda p: p['age'])\n\nDecorators: A function that takes a function and returns a modified version.\ndef timer(func):\n    def wrapper(*args, **kwargs):\n        start = time.time()\n        result = func(*args, **kwargs)\n        print(f\"{func.__name__} took {time.time()-start:.2f}s\")\n        return result\n    return wrapper\n\n@timer is syntactic sugar for: my_func = timer(my_func)",
            examples: "greet('Alice', 'extra1', age=25) → Hello Alice, extra1, age=25\n@timer above any function automatically prints execution time.",
            codeExamples: "import time\nfrom functools import wraps\n\ndef timer(func):\n    @wraps(func)  # preserves original function name/docstring\n    def wrapper(*args, **kwargs):\n        start = time.time()\n        result = func(*args, **kwargs)\n        print(f\"{func.__name__} took {time.time()-start:.4f}s\")\n        return result\n    return wrapper\n\n@timer\ndef slow_function():\n    time.sleep(1)\n    return \"done\"\n\nresult = slow_function()  # prints: slow_function took 1.0012s",
            output: "slow_function took 1.0012s",
            stepByStep: "1. Define functions with def name(params).\n2. Use *args for variable positional arguments.\n3. Use **kwargs for variable keyword arguments.\n4. Use lambda for short anonymous functions.\n5. Write decorators as wrapper functions.\n6. Apply with @decorator syntax.\n7. Use @wraps to preserve original function metadata.",
            keyConcepts: "- Functions are first-class objects\n- *args: tuple of extra positional args\n- **kwargs: dict of extra keyword args\n- Lambda: anonymous single-expression function\n- Decorator: function wrapping another function\n- @wraps preserves original function metadata",
            memoryTrick: "Decorator pattern: 'Wrap and Enhance.' The decorator wraps the function to add features without touching the original.",
            commonMistakes: "1. Mutable default arguments: def f(lst=[]) — the list is shared across calls. Use def f(lst=None): lst = lst or [].\n2. Forgetting @wraps in decorators — function name and docstring are lost.\n3. Confusing *args (positional tuple) with **kwargs (keyword dict).\n4. Lambda with assignment: lambdas are expressions only, no statements.",
            interviewPoints: "Q: What is a decorator? A: A function that wraps another function to add behavior (logging, auth, caching) without modifying the original.\nQ: What's the difference between *args and **kwargs? A: *args collects extra positional arguments as a tuple. **kwargs collects keyword arguments as a dictionary.",
            summary: "- *args: extra positional args as tuple\n- **kwargs: extra keyword args as dict\n- Lambda: anonymous single-expression function\n- Decorators wrap functions with additional behavior\n- @decorator is sugar for func = decorator(func)\n- Use @wraps to preserve function metadata",
            notes: "Built-in decorators: @property, @staticmethod, @classmethod, @functools.lru_cache (memoization).",
            resources: "[Real Python Decorators](https://realpython.com/primer-on-python-decorators/)"
          },
          mcqs: [
            { question: "What does *args collect in a function?", optionA: "Keyword arguments as a dict", optionB: "Extra positional arguments as a tuple", optionC: "All arguments as a list", optionD: "The function name", correctAnswer: "B", explanation: "*args collects all extra positional arguments into a tuple. def f(a, *args): with f(1,2,3) → a=1, args=(2,3).", difficulty: "EASY" },
            { question: "What does a Python decorator do?", optionA: "Adds visual styling", optionB: "Wraps a function to add behavior without modifying the original function's code", optionC: "Deletes the function", optionD: "Makes the function private", correctAnswer: "B", explanation: "Decorators wrap functions: @timer adds timing around a function without changing the function itself.", difficulty: "MEDIUM" },
            { question: "Why is def f(lst=[]) a Python gotcha?", optionA: "Lists can't be defaults", optionB: "The default list is created once and shared across all calls — mutations persist", optionC: "It causes a syntax error", optionD: "Python ignores default arguments", correctAnswer: "B", explanation: "Default mutable arguments are evaluated once at function definition. Subsequent calls share the same list object. Fix: use None as default.", difficulty: "HARD" }
          ],
          practice: { title: "Custom Decorators", description: "Write three decorators: 1) @timer that prints execution time, 2) @retry(n) that retries a function n times on exception, 3) @memoize that caches results.", difficulty: "MEDIUM", topic: "Python Decorators", input: "Functions to decorate", output: "Enhanced behavior (timing, retries, caching)", examples: "@timer def slow(): time.sleep(1) → prints '1.00s'", expectedBehavior: "Decorators correctly wrap and enhance functions", constraints: "Use @wraps, handle *args/**kwargs", sourceType: "NATIVE", isLeetCode: false },
          assignment: null
        },
        {
          name: "Python Data Structures",
          slug: "python-data-structures",
          reqPractice: true, reqAssignment: false,
          lesson: {
            title: "Lists, Dicts, Sets & Tuples",
            introduction: "Python's built-in data structures cover most needs: lists (ordered, mutable sequences), dicts (key-value mappings), sets (unique unordered elements), and tuples (immutable sequences). Comprehensions provide concise syntax for creating and transforming these collections.",
            simpleExplanation: "List = shopping list (ordered, changeable). Dict = phone book (name → number lookup). Set = guest list (no duplicates). Tuple = GPS coordinates (fixed, can't change latitude/longitude after setting).",
            whyItIsUsed: "Choosing the right data structure matters: dict lookup is O(1) vs list search O(n). Sets automatically handle uniqueness. Comprehensions reduce 5-line loops to 1 line.",
            realWorldAnalogy: "A dict is like a real dictionary: word (key) → definition (value). A set is like a bag of unique marbles — you can check if a marble exists instantly. A tuple is like a sealed envelope — read the contents but can't change them.",
            syntax: "# List\nnums = [1, 2, 3]\nnums.append(4); nums[0]  # index access\n\n# Dict\nuser = {'name': 'Alice', 'age': 25}\nuser['email'] = 'a@b.com'; user.get('phone', 'N/A')\n\n# Set\nunique = {1, 2, 3, 2, 1}  # {1, 2, 3}\n\n# Tuple\npoint = (3, 4)  # immutable",
            explanation: "List methods: append, pop, insert, extend, sort, reverse, index, count.\nSlicing: lst[1:4] (elements 1,2,3), lst[::-1] (reversed), lst[::2] (every 2nd).\n\nDict methods: get(key, default), items(), keys(), values(), update(), pop(key).\nDict comprehension: {k: v for k, v in items}\n\nSet operations: union (|), intersection (&), difference (-), symmetric_difference (^).\nset.add(), set.discard(), 'in' check is O(1).\n\nTuple: Immutable. Used for fixed data, dict keys, function returns.\nNamed tuples: from collections import namedtuple; Point = namedtuple('Point', ['x','y'])\n\nList comprehension: [x**2 for x in range(10) if x % 2 == 0]\nEquivalent to: loop + condition + append in 3 lines.",
            examples: "Remove duplicates: list(set(original_list)).\nCount occurrences: from collections import Counter; Counter(words).most_common(5).\nMerge dicts: {**dict1, **dict2} (Python 3.5+).",
            codeExamples: "# Comprehensions\nsquares = [x**2 for x in range(10)]  # [0, 1, 4, 9, 16, ...]\neven_squares = [x**2 for x in range(10) if x % 2 == 0]  # [0, 4, 16, 36, 64]\n\n# Dict comprehension: word lengths\nwords = ['hello', 'world', 'python']\nword_lens = {w: len(w) for w in words}  # {'hello': 5, 'world': 5, 'python': 6}\n\n# Set operations\na = {1, 2, 3, 4}\nb = {3, 4, 5, 6}\nprint(a & b)  # {3, 4} intersection\nprint(a | b)  # {1, 2, 3, 4, 5, 6} union\nprint(a - b)  # {1, 2} difference",
            output: "[0, 4, 16, 36, 64]\n{'hello': 5, 'world': 5, 'python': 6}\n{3, 4}\n{1, 2, 3, 4, 5, 6}\n{1, 2}",
            stepByStep: "1. Use list for ordered, mutable sequences.\n2. Use dict for key-value lookups (O(1)).\n3. Use set for unique elements and membership testing.\n4. Use tuple for immutable, fixed data.\n5. Use comprehensions for concise creation.\n6. Use Counter for counting occurrences.",
            keyConcepts: "- List: ordered, mutable, indexed\n- Dict: key-value, O(1) lookup\n- Set: unique, O(1) membership test\n- Tuple: immutable sequence\n- Comprehensions: concise creation syntax\n- Slicing: lst[start:stop:step]",
            memoryTrick: "Python collections: 'Lists are Ordered, Dicts are Keyed, Sets are Unique, Tuples are Sealed.' LODUS.",
            commonMistakes: "1. Using list for membership testing — O(n). Use set — O(1).\n2. Modifying dict while iterating — RuntimeError. Iterate over a copy: list(d.items()).\n3. Forgetting that dict keys must be hashable (immutable) — lists can't be keys, tuples can.\n4. Single-element tuple: (1) is just 1 in parentheses. Use (1,) with trailing comma.",
            interviewPoints: "Q: List vs tuple? A: Lists are mutable (can add/remove), tuples are immutable (fixed after creation). Tuples are hashable (can be dict keys).\nQ: How does dict lookup achieve O(1)? A: Dicts use hash tables internally. The key is hashed to find the storage bucket directly.",
            summary: "- List: ordered, mutable, indexed — append/pop/slice\n- Dict: key-value, O(1) lookup — get/items/update\n- Set: unique elements, O(1) membership — union/intersection\n- Tuple: immutable — used for fixed data and dict keys\n- Comprehensions for concise collection creation\n- Choose structure by access pattern",
            notes: "Python 3.7+ dicts maintain insertion order. Use OrderedDict only if you need explicit ordering semantics.",
            resources: "[Python Data Structures](https://docs.python.org/3/tutorial/datastructures.html)"
          },
          mcqs: [
            { question: "What is the time complexity of checking 'x in my_set'?", optionA: "O(n)", optionB: "O(1) average", optionC: "O(log n)", optionD: "O(n²)", correctAnswer: "B", explanation: "Sets use hash tables. Membership testing is O(1) average. Lists require O(n) linear search.", difficulty: "EASY" },
            { question: "What does [x**2 for x in range(5)] produce?", optionA: "[1, 4, 9, 16, 25]", optionB: "[0, 1, 4, 9, 16]", optionC: "[0, 2, 4, 6, 8]", optionD: "Error", correctAnswer: "B", explanation: "range(5) = 0,1,2,3,4. Squaring each: 0,1,4,9,16.", difficulty: "EASY" },
            { question: "Why can't a list be used as a dictionary key?", optionA: "Lists are too large", optionB: "Lists are mutable and therefore not hashable — dict keys must be hashable (immutable)", optionC: "Python doesn't support it syntactically", optionD: "Lists don't have a __hash__ method by default", correctAnswer: "B", explanation: "Dict keys must be hashable (have a consistent hash value). Mutable objects like lists can change, making their hash invalid. Tuples are immutable and can be keys.", difficulty: "MEDIUM" }
          ],
          practice: { title: "Data Structure Operations", description: "1) Use a dict to count character frequency in a string. 2) Use set operations to find common elements between two lists. 3) Use list comprehensions to filter and transform data.", difficulty: "EASY", topic: "Python Collections", input: "Strings and lists", output: "Frequency dict, common elements, transformed list", examples: "counter('hello') → {'h':1, 'e':1, 'l':2, 'o':1}", expectedBehavior: "Correct use of dict, set, and comprehensions", constraints: "Use comprehensions where possible", sourceType: "NATIVE", isLeetCode: false },
          assignment: null
        }
      ]
    },
    {
      name: "Stage 2: Intermediate Python",
      concepts: [
        {
          name: "File Handling & JSON",
          slug: "python-file-handling",
          reqPractice: true, reqAssignment: false,
          lesson: {
            title: "File I/O, CSV & JSON in Python",
            introduction: "Python makes file handling simple with the open() built-in and context managers (with statement). The csv module reads/writes tabular data, and the json module serializes Python objects to JSON strings and back. These are essential for data processing, configuration, and API integration.",
            simpleExplanation: "open() is like opening a drawer. The 'with' statement ensures you close the drawer when done (even if you trip and fall). Modes: 'r' = read only, 'w' = write (erases first), 'a' = append (adds to end).",
            whyItIsUsed: "Programs need to read config files, process CSV data exports, communicate with APIs via JSON, and log information. Python's file handling is simpler than most languages — 3 lines to read a file vs 10+ in Java.",
            realWorldAnalogy: "The 'with' statement is like a self-closing door. You walk through (use the file), and the door closes automatically behind you — you never forget to close it.",
            syntax: "# Read file\nwith open('data.txt', 'r') as f:\n    content = f.read()\n\n# Write JSON\nimport json\nwith open('data.json', 'w') as f:\n    json.dump({'name': 'Alice'}, f, indent=2)",
            explanation: "File modes: 'r' (read), 'w' (write/create), 'a' (append), 'rb'/'wb' (binary).\n\nContext manager (with): Automatically closes the file when the block exits, even if an exception occurs. Always use 'with' — never bare open().\n\nReading: f.read() (entire file), f.readline() (one line), f.readlines() (list of lines), for line in f (most memory-efficient).\n\nCSV module: csv.reader(f) for lists, csv.DictReader(f) for dicts with headers as keys.\n\nJSON module:\n- json.dumps(obj) → string\n- json.dump(obj, file) → write to file\n- json.loads(string) → Python object\n- json.load(file) → read from file\n- indent=2 for pretty printing",
            examples: "Read CSV: each row becomes a dict with column headers as keys.\nParse API response: json.loads(response.text) → Python dict.",
            codeExamples: "import csv, json\n\n# Read CSV as dicts\nwith open('users.csv') as f:\n    reader = csv.DictReader(f)\n    users = [row for row in reader]\n# users = [{'name': 'Alice', 'age': '25'}, ...]\n\n# Write JSON\nwith open('users.json', 'w') as f:\n    json.dump(users, f, indent=2)\n\n# Read JSON\nwith open('users.json') as f:\n    data = json.load(f)\nprint(data[0]['name'])  # Alice",
            output: "Alice",
            stepByStep: "1. Always use 'with open()' for file operations.\n2. Choose the right mode: r, w, a.\n3. Use csv.DictReader for CSV files with headers.\n4. Use json.load/dump for file I/O, json.loads/dumps for strings.\n5. Handle FileNotFoundError with try/except.\n6. Use encoding='utf-8' for international characters.",
            keyConcepts: "- with open() as f: context manager (auto-close)\n- Modes: r (read), w (write), a (append)\n- csv.DictReader: CSV rows as dictionaries\n- json.dump/load: file I/O\n- json.dumps/loads: string conversion\n- for line in f: memory-efficient line reading",
            memoryTrick: "JSON methods: 's' = string. dump/load = file, dumps/loads = string. The 's' stands for 'string'.",
            commonMistakes: "1. Using open() without 'with' — file may not close on exception.\n2. Using 'w' mode accidentally — it erases existing content.\n3. Forgetting encoding: open('file.txt', encoding='utf-8') for non-ASCII.\n4. Loading CSV numbers as strings — csv.reader returns strings, must convert.",
            interviewPoints: "Q: Why use 'with' for file operations? A: The context manager guarantees the file is closed, even if an exception occurs. Prevents resource leaks.\nQ: Difference between json.dump and json.dumps? A: dump writes to a file object. dumps returns a string. The 's' stands for 'string'.",
            summary: "- Always use 'with open()' for files\n- Modes: r=read, w=write, a=append\n- csv module for tabular data\n- json module for structured data\n- dump/load for files, dumps/loads for strings\n- Context managers auto-close resources",
            notes: "For large files, use for line in f: instead of f.readlines() to avoid loading the entire file into memory.",
            resources: "[Python File I/O](https://docs.python.org/3/tutorial/inputoutput.html)"
          },
          mcqs: [
            { question: "Why should you use 'with open()' instead of just 'open()'?", optionA: "It's faster", optionB: "The context manager guarantees the file is closed, even if an exception occurs", optionC: "It's required in Python 3", optionD: "It reads files in parallel", correctAnswer: "B", explanation: "'with' ensures __exit__ (file close) runs even if an error occurs inside the block. Without it, you risk resource leaks.", difficulty: "EASY" },
            { question: "What's the difference between json.dump() and json.dumps()?", optionA: "dump is for lists, dumps for dicts", optionB: "dump writes to a file, dumps returns a string", optionC: "dumps is deprecated", optionD: "No difference", correctAnswer: "B", explanation: "json.dump(obj, file) writes to a file. json.dumps(obj) returns a JSON string. The 's' = string.", difficulty: "MEDIUM" },
            { question: "What does file mode 'a' do?", optionA: "Reads the file", optionB: "Opens the file for appending — writes to the end without erasing existing content", optionC: "Creates an archive", optionD: "Opens in ASCII mode", correctAnswer: "B", explanation: "'a' mode opens for append. New writes go to the end. 'w' would erase existing content first.", difficulty: "EASY" }
          ],
          practice: { title: "CSV to JSON Converter", description: "Read a CSV file, filter rows based on a column value, transform the data, and write the results to a JSON file.", difficulty: "EASY", topic: "File I/O", input: "CSV file with headers", output: "Filtered JSON file", examples: "Read users.csv → filter active=True → write to active_users.json", expectedBehavior: "Correct CSV reading, filtering, and JSON writing", constraints: "Use context managers, csv.DictReader, json.dump", sourceType: "NATIVE", isLeetCode: false },
          assignment: null
        },
        {
          name: "OOP in Python",
          slug: "python-oop",
          reqPractice: true, reqAssignment: false,
          lesson: {
            title: "Object-Oriented Python",
            introduction: "Python supports OOP with classes, inheritance, and special 'dunder' (double underscore) methods. Unlike Java, Python doesn't have access modifiers — convention uses _prefix for private. The @property decorator creates computed attributes, and super() calls parent methods.",
            simpleExplanation: "__init__ is the constructor — it sets up the object when created. 'self' is the object referring to itself, like saying 'my name is...' in an introduction. Dunder methods (__str__, __len__) let your objects work with built-in functions like print() and len().",
            whyItIsUsed: "OOP in Python is flexible — no boilerplate getters/setters (@property handles it), multiple inheritance is supported, and duck typing means 'if it walks like a duck and quacks like a duck, it's a duck' (behavior over type).",
            realWorldAnalogy: "A class is a recipe, an object is the dish made from it. __init__ is the cooking process. self is the dish referring to itself: 'I have 3 servings, I was made with tomatoes.'",
            syntax: "class Dog:\n    def __init__(self, name, breed):\n        self.name = name\n        self._breed = breed  # convention: private\n    \n    def __str__(self):\n        return f\"{self.name} ({self._breed})\"\n    \n    @property\n    def breed(self):\n        return self._breed",
            explanation: "__init__(self): Constructor. Called when object is created. self = the instance.\n\nDunder methods:\n- __str__: what print(obj) shows\n- __repr__: unambiguous representation (for debugging)\n- __len__: makes len(obj) work\n- __eq__: makes obj1 == obj2 work\n- __lt__: enables sorting with <\n\n@property: Getter without parentheses. obj.name instead of obj.get_name().\n@name.setter: Setter with validation.\n\nInheritance: class Child(Parent). super().__init__() calls parent constructor.\nMultiple inheritance: class C(A, B) — uses MRO (Method Resolution Order).\n\nPrivacy convention: _private (one underscore = internal), __private (two = name-mangled).",
            examples: "class BankAccount with @property balance, @balance.setter that validates non-negative.\n__str__ returns 'Account #123: $500.00' for print().",
            codeExamples: "class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self._balance = balance\n    \n    @property\n    def balance(self):\n        return self._balance\n    \n    def deposit(self, amount):\n        if amount <= 0: raise ValueError(\"Amount must be positive\")\n        self._balance += amount\n    \n    def __str__(self):\n        return f\"Account({self.owner}: ${self._balance:.2f})\"\n    \n    def __repr__(self):\n        return f\"BankAccount('{self.owner}', {self._balance})\"\n\nacc = BankAccount('Alice', 100)\nacc.deposit(50)\nprint(acc)         # Account(Alice: $150.00)\nprint(acc.balance) # 150 (property, no parentheses)",
            output: "Account(Alice: $150.00)\n150",
            stepByStep: "1. Define class with class ClassName:.\n2. __init__ sets up instance attributes with self.\n3. Add dunder methods for built-in integration.\n4. Use @property for computed/validated attributes.\n5. Use inheritance with class Child(Parent):.\n6. Call super().__init__() in child constructors.",
            keyConcepts: "- __init__: constructor, self = instance\n- Dunder methods: __str__, __repr__, __len__, __eq__\n- @property: attribute-style access with getter logic\n- Inheritance: class Child(Parent)\n- super(): call parent methods\n- Convention: _private prefix",
            memoryTrick: "Dunder methods make objects play nice with Python built-ins. __str__ = print, __len__ = len, __eq__ = ==.",
            commonMistakes: "1. Forgetting self as first parameter in methods.\n2. Class attributes vs instance attributes: class-level are shared by all instances.\n3. Mutable class attributes: class Foo: items = [] — shared across all instances.\n4. Not calling super().__init__() in child class — parent isn't initialized.",
            interviewPoints: "Q: What is self in Python? A: Reference to the current instance. Passed automatically as the first argument to instance methods.\nQ: What are dunder methods? A: Special methods with double underscores (__init__, __str__) that integrate with Python's built-in operations.",
            summary: "- __init__ for construction, self for instance reference\n- Dunder methods integrate with built-ins\n- @property for computed attributes\n- Inheritance with super()\n- Convention: _prefix for private members\n- Duck typing: behavior over type checking",
            notes: "Python 3.10+ dataclasses: @dataclass automatically generates __init__, __repr__, __eq__.",
            resources: "[Python OOP Tutorial](https://docs.python.org/3/tutorial/classes.html)"
          },
          mcqs: [
            { question: "What is 'self' in Python class methods?", optionA: "A keyword like 'this' in Java", optionB: "A reference to the current instance, passed as the first argument by convention", optionC: "A global variable", optionD: "The class itself", correctAnswer: "B", explanation: "self refers to the instance calling the method. Python passes it automatically, but you must declare it as the first parameter.", difficulty: "EASY" },
            { question: "What does the __str__ dunder method do?", optionA: "Converts to integer", optionB: "Defines what print(object) displays — the human-readable string representation", optionC: "Makes the object iterable", optionD: "Checks string equality", correctAnswer: "B", explanation: "__str__ returns a human-readable string. Called by print() and str(). __repr__ is for developers/debugging.", difficulty: "MEDIUM" },
            { question: "What does @property decorator do?", optionA: "Makes an attribute public", optionB: "Allows method access like an attribute (no parentheses) with optional getter/setter logic", optionC: "Creates a class variable", optionD: "Freezes the attribute", correctAnswer: "B", explanation: "@property lets you access a method like an attribute: obj.name instead of obj.get_name(). Add @name.setter for write access with validation.", difficulty: "MEDIUM" }
          ],
          practice: { title: "Class Design", description: "Design a Library system: Book class (title, author, ISBN), Library class (add/remove/search books), with proper __str__, __repr__, and @property decorators.", difficulty: "MEDIUM", topic: "Python OOP", input: "Book and library operations", output: "Library with search and display", examples: "lib.add(Book('1984', 'Orwell', '978-0451524935'))", expectedBehavior: "Proper OOP with dunder methods and properties", constraints: "Use @property, __str__, __repr__", sourceType: "NATIVE", isLeetCode: false },
          assignment: null
        },
        {
          name: "Generators & Comprehensions",
          slug: "python-generators",
          reqPractice: true, reqAssignment: false,
          lesson: {
            title: "Generators, Iterators & Comprehensions",
            introduction: "Generators produce values one at a time using 'yield' instead of building an entire list in memory. A generator that produces 1 billion numbers uses almost no memory, while a list would need ~8GB. Comprehensions provide concise syntax for creating lists, dicts, sets, and generators.",
            simpleExplanation: "A list is like printing all 1000 pages of a book at once — uses lots of paper (memory). A generator is like an e-reader that shows one page at a time — uses almost no paper, you just ask for the next page when ready (yield).",
            whyItIsUsed: "Processing large datasets (millions of rows, huge files) without running out of memory. Generators enable lazy evaluation — values are computed only when requested, saving both memory and computation time.",
            realWorldAnalogy: "A generator is like a ticket machine that prints one ticket at a time when you press the button (next()). A list is like pre-printing all tickets for the year — wasteful if you only need today's.",
            syntax: "# Generator function\ndef count_up(n):\n    i = 0\n    while i < n:\n        yield i\n        i += 1\n\n# Generator expression\ngen = (x**2 for x in range(1000000))  # no memory used yet\nprint(next(gen))  # 0 — computes on demand",
            explanation: "yield vs return: return exits the function. yield pauses it, returns a value, and resumes from that point on the next next() call.\n\nGenerator function: uses yield. Returns a generator object.\nGenerator expression: (expr for x in iterable) — like list comprehension but with () instead of [].\n\nList comprehension: [expr for x in iterable if condition] — creates full list in memory.\nDict comprehension: {k: v for k, v in items}\nSet comprehension: {expr for x in iterable}\nGenerator expression: (expr for x in iterable) — lazy, no memory allocation.\n\nitertools module: chain, islice, groupby, zip_longest, product — efficient iterator tools.\n\nMemory comparison:\nlist(range(10_000_000)) → ~400MB\nrange(10_000_000) → ~48 bytes (generator-like)",
            examples: "Read million-line file memory-efficiently: (line.strip() for line in open('big.txt'))\nPipeline: gen1 = (parse(line) for line in file); gen2 = (transform(item) for item in gen1)",
            codeExamples: "# Memory-efficient file processing\ndef read_large_csv(filename):\n    with open(filename) as f:\n        header = f.readline().strip().split(',')\n        for line in f:\n            values = line.strip().split(',')\n            yield dict(zip(header, values))\n\n# Pipeline of generators\nrows = read_large_csv('data.csv')\nactive = (r for r in rows if r['status'] == 'active')\nnames = (r['name'] for r in active)\nfor name in names:  # processes one row at a time\n    print(name)",
            output: "Alice\nCharlie\n(only active users, one at a time)",
            stepByStep: "1. Use list comprehension [x for x in ...] when you need all values.\n2. Use generator expression (x for x in ...) for large/infinite sequences.\n3. Use yield in functions for complex generation logic.\n4. Chain generators for memory-efficient pipelines.\n5. Use itertools for advanced iteration patterns.\n6. Generators are single-use — can't rewind.",
            keyConcepts: "- yield pauses and resumes function execution\n- Generators produce values on demand (lazy)\n- Generator expressions: () instead of []\n- List comprehension: builds full list in memory\n- Generators are single-use (can't restart)\n- itertools for advanced iteration",
            memoryTrick: "[] = List (all at once), () = Generator (one at a time). Parentheses are like a keyhole — you see one item at a time.",
            commonMistakes: "1. Using list comprehension for huge datasets — runs out of memory. Use generator.\n2. Trying to reuse a generator — they're exhausted after one pass.\n3. Calling list() on a generator of billions of items — defeats the purpose.\n4. Forgetting that generators are lazy — side effects don't happen until you iterate.",
            interviewPoints: "Q: yield vs return? A: return exits the function. yield pauses it, returns a value, and resumes on next iteration.\nQ: When to use generator vs list? A: Generator for large/infinite sequences or memory-constrained processing. List when you need random access or multiple passes.",
            summary: "- Generators: lazy, memory-efficient value production\n- yield pauses and resumes function execution\n- Generator expression: (x for x in ...) — no memory\n- List comprehension: [x for x in ...] — full list in memory\n- Chain generators for processing pipelines\n- Single-use: can't restart after exhaustion",
            notes: "Python 3.3+ supports 'yield from' for delegating to sub-generators.",
            resources: "[Python Generators](https://realpython.com/introduction-to-python-generators/)"
          },
          mcqs: [
            { question: "What's the main advantage of generators over lists?", optionA: "They are faster", optionB: "They produce values one at a time, using almost no memory regardless of size", optionC: "They support indexing", optionD: "They are easier to write", correctAnswer: "B", explanation: "Generators don't store all values in memory. A generator of 1 billion numbers uses ~100 bytes vs ~8GB for a list.", difficulty: "EASY" },
            { question: "What does 'yield' do in a Python function?", optionA: "Exits the function permanently", optionB: "Pauses the function, returns a value, and resumes from that point on the next call", optionC: "Creates a list", optionD: "Raises an exception", correctAnswer: "B", explanation: "yield saves the function's state and returns a value. On the next next() call, execution resumes right after the yield.", difficulty: "MEDIUM" },
            { question: "What's the difference between (x for x in range(10)) and [x for x in range(10)]?", optionA: "No difference", optionB: "() creates a lazy generator, [] creates a full list in memory", optionC: "() creates a tuple", optionD: "[] is faster", correctAnswer: "B", explanation: "Generator expression (()) computes values on demand. List comprehension ([]) computes all values immediately and stores them.", difficulty: "MEDIUM" }
          ],
          practice: { title: "Generator Pipeline", description: "Build a data processing pipeline using generators: read lines from a file, parse each line, filter based on a condition, and transform the results — all without loading the entire file.", difficulty: "MEDIUM", topic: "Python Generators", input: "Large text file", output: "Processed results one at a time", examples: "lines → parsed → filtered → transformed", expectedBehavior: "Memory-efficient processing using generator chaining", constraints: "Use yield and generator expressions only", sourceType: "NATIVE", isLeetCode: false },
          assignment: null
        }
      ]
    },
    {
      name: "Stage 3: Python Applications",
      concepts: [
        {
          name: "Working with APIs",
          slug: "python-apis",
          reqPractice: false, reqAssignment: false,
          lesson: {
            title: "Consuming APIs with Python",
            introduction: "The requests library is Python's most popular HTTP client — simple, elegant, and powerful. It lets you call REST APIs, send data, handle authentication, and process JSON responses. Almost every Python application interacts with external APIs for data, authentication, or third-party services.",
            simpleExplanation: "The requests library is like making phone calls to other services. requests.get() is asking a question. requests.post() is sending information. The response tells you if the call went through (status_code) and what they said back (.json()).",
            whyItIsUsed: "APIs are everywhere: weather data, payment processing (Stripe), maps (Google), social media (Twitter), AI (OpenAI). Python's requests library makes calling these APIs as simple as 3 lines of code.",
            realWorldAnalogy: "Using an API is like using a drive-through intercom. You speak into the microphone (send request), the kitchen processes your order (server), and you receive food at the window (response). You don't need to know how the kitchen works.",
            syntax: "import requests\n\nresponse = requests.get('https://api.example.com/users')\ndata = response.json()\n\nresponse = requests.post('https://api.example.com/users',\n    json={'name': 'Alice'},\n    headers={'Authorization': 'Bearer token123'})",
            explanation: "HTTP methods: requests.get(), .post(), .put(), .patch(), .delete().\n\nResponse object:\n- response.status_code: HTTP status (200, 404, 500)\n- response.json(): parse JSON body\n- response.text: raw text body\n- response.headers: response headers\n- response.raise_for_status(): raises HTTPError for 4xx/5xx\n\nSending data:\n- params={}: query parameters (GET)\n- json={}: JSON body (POST/PUT)\n- data={}: form data\n- headers={}: custom headers\n\nAuthentication:\n- Bearer token: headers={'Authorization': 'Bearer TOKEN'}\n- API key: params={'api_key': KEY} or headers={'X-API-Key': KEY}\n- Basic auth: auth=('username', 'password')",
            examples: "Get weather: requests.get('https://api.openweathermap.org/data/2.5/weather', params={'q': 'London', 'appid': KEY})\nPost to API: requests.post(url, json={'name': 'Alice'}, headers={'Authorization': 'Bearer tok'}).",
            codeExamples: "import requests\n\n# GET with error handling\ndef get_user(user_id):\n    try:\n        resp = requests.get(f'https://jsonplaceholder.typicode.com/users/{user_id}')\n        resp.raise_for_status()\n        user = resp.json()\n        return user['name']\n    except requests.exceptions.HTTPError as e:\n        print(f\"HTTP Error: {e}\")\n    except requests.exceptions.ConnectionError:\n        print(\"Connection failed\")\n    return None\n\nprint(get_user(1))  # Leanne Graham",
            output: "Leanne Graham",
            stepByStep: "1. Install: pip install requests.\n2. Import requests.\n3. Choose method: get, post, put, delete.\n4. Pass params/json/headers as needed.\n5. Check response.status_code.\n6. Parse with response.json().\n7. Handle errors with try/except or raise_for_status().",
            keyConcepts: "- requests.get/post/put/delete for HTTP methods\n- response.json() parses JSON\n- response.status_code for HTTP status\n- raise_for_status() throws on errors\n- json= for JSON body, params= for query string\n- headers= for authentication",
            memoryTrick: "Request recipe: Method(URL, json=body, headers=auth, params=query). MUJHP.",
            commonMistakes: "1. Not handling errors — API calls can fail (network, 404, 500).\n2. Not checking status_code — response might be an error message, not data.\n3. Hardcoding API keys — store them in environment variables.\n4. Not setting timeouts — requests can hang forever. Use timeout=10.",
            interviewPoints: "Q: How do you handle API errors? A: Check status_code, use raise_for_status() for exceptions, wrap in try/except for network errors.\nQ: How do you send authenticated requests? A: Pass headers={'Authorization': 'Bearer TOKEN'} or use auth= parameter.",
            summary: "- requests library for HTTP calls\n- .get(), .post(), .put(), .delete()\n- .json() to parse response\n- .raise_for_status() for error checking\n- json= for body, params= for query, headers= for auth\n- Always handle errors and set timeouts",
            notes: "For async API calls, use httpx or aiohttp instead of requests.",
            resources: "[Requests Docs](https://requests.readthedocs.io/)"
          },
          mcqs: [
            { question: "What does response.json() do?", optionA: "Sends a JSON request", optionB: "Parses the response body as JSON and returns a Python dict/list", optionC: "Validates JSON syntax", optionD: "Creates a JSON file", correctAnswer: "B", explanation: "response.json() deserializes the JSON response body into a Python dictionary or list.", difficulty: "EASY" },
            { question: "What does response.raise_for_status() do?", optionA: "Returns the status code", optionB: "Raises an HTTPError exception for 4xx and 5xx status codes", optionC: "Sets the status code", optionD: "Prints the status", correctAnswer: "B", explanation: "raise_for_status() checks if the response was successful (2xx). If not, it raises an HTTPError exception, enabling clean error handling.", difficulty: "MEDIUM" },
            { question: "How do you send a JSON body in a POST request?", optionA: "requests.post(url, body={'key': 'value'})", optionB: "requests.post(url, json={'key': 'value'})", optionC: "requests.post(url, {'key': 'value'})", optionD: "requests.post(url, data='json')", correctAnswer: "B", explanation: "The json= parameter automatically serializes the dict to JSON and sets Content-Type: application/json.", difficulty: "EASY" }
          ],
          practice: null, assignment: null
        },
        {
          name: "Virtual Environments & Packages",
          slug: "python-venvs",
          reqPractice: false, reqAssignment: false,
          lesson: {
            title: "Virtual Environments & Package Management",
            introduction: "Virtual environments isolate project dependencies — each project gets its own set of packages, preventing conflicts. Without them, upgrading a package for one project could break another. pip manages package installation, and requirements.txt documents dependencies.",
            simpleExplanation: "A virtual environment is like having separate toolboxes for different projects. Project A needs screwdriver v2, Project B needs screwdriver v3. Without venvs, they'd fight over one shared toolbox. With venvs, each has their own.",
            whyItIsUsed: "Real-world projects have different dependency versions. Django 4 project needs a different set of packages than your Flask 2 project. Virtual environments prevent 'dependency hell' — conflicting package versions breaking each other.",
            realWorldAnalogy: "Like having separate medicine cabinets for different patients. Patient A's medication might be harmful to Patient B. Each cabinet (venv) is isolated.",
            syntax: "# Create venv\npython -m venv myenv\n\n# Activate (Windows)\nmyenv\\Scripts\\activate\n# Activate (Mac/Linux)\nsource myenv/bin/activate\n\n# Install packages\npip install requests flask\npip freeze > requirements.txt\npip install -r requirements.txt",
            explanation: "python -m venv myenv: Creates a virtual environment in the myenv folder.\nActivate: Switches your shell to use the venv's Python and pip.\nDeactivate: Restores system Python.\n\npip commands:\n- pip install package: Install a package.\n- pip install package==2.0: Install specific version.\n- pip freeze: List all installed packages with versions.\n- pip freeze > requirements.txt: Save dependency snapshot.\n- pip install -r requirements.txt: Install from snapshot.\n\nrequirements.txt: Lists all project dependencies with versions. Other developers run pip install -r requirements.txt to get the exact same environment.\n\nModern alternatives:\n- pyproject.toml: New standard config file (PEP 621).\n- poetry: Dependency management + venv in one tool.\n- pipenv: pip + venv combined.\n\n.gitignore: Add the venv folder (myenv/) — never commit it to Git.",
            examples: "Project A: Flask 2.0, requests 2.28. Project B: Django 4.0, requests 2.31. Each has its own venv with its own packages.",
            codeExamples: "# Full workflow\npython -m venv venv\nvenv\\Scripts\\activate  # Windows\npip install flask requests sqlalchemy\npip freeze > requirements.txt\n\n# requirements.txt contents:\n# Flask==3.0.0\n# requests==2.31.0\n# SQLAlchemy==2.0.23\n\n# Another developer clones the repo:\ngit clone repo\npython -m venv venv\nvenv\\Scripts\\activate\npip install -r requirements.txt\n# Exact same dependencies!",
            output: "Successfully installed Flask-3.0.0 requests-2.31.0 SQLAlchemy-2.0.23",
            stepByStep: "1. Create venv: python -m venv venv.\n2. Activate: source venv/bin/activate (or venv\\Scripts\\activate on Windows).\n3. Install packages: pip install package_name.\n4. Save dependencies: pip freeze > requirements.txt.\n5. Add venv/ to .gitignore.\n6. Commit requirements.txt to Git.\n7. Others install with: pip install -r requirements.txt.",
            keyConcepts: "- Virtual environment: isolated package space\n- python -m venv: create a venv\n- pip: install, uninstall, freeze\n- requirements.txt: dependency snapshot\n- Never commit the venv folder to Git\n- Activate venv before installing packages",
            memoryTrick: "Venv workflow: Create → Activate → Install → Freeze → Gitignore. CAIFG.",
            commonMistakes: "1. Installing globally without a venv — pollutes system Python.\n2. Committing the venv folder to Git — it's OS-specific and huge.\n3. Not activating the venv — pip installs globally.\n4. Forgetting to update requirements.txt after adding a package.",
            interviewPoints: "Q: What is a virtual environment? A: An isolated Python installation with its own packages, preventing dependency conflicts between projects.\nQ: What is requirements.txt? A: A file listing all project dependencies with exact versions, enabling reproducible environments.",
            summary: "- Virtual environments isolate project dependencies\n- python -m venv creates, activate to use\n- pip install/freeze for package management\n- requirements.txt documents exact versions\n- Never commit venv to Git, commit requirements.txt\n- Use venv for every project — always",
            notes: "Python 3.12+ includes pip by default. For older versions, install pip separately.",
            resources: "[Python venv Docs](https://docs.python.org/3/library/venv.html)"
          },
          mcqs: [
            { question: "What problem do virtual environments solve?", optionA: "Slow Python performance", optionB: "Dependency conflicts between projects that need different package versions", optionC: "Security vulnerabilities", optionD: "Code formatting", correctAnswer: "B", explanation: "Without venvs, all projects share system packages. Upgrading one project's package can break another. Venvs isolate each project.", difficulty: "EASY" },
            { question: "What does 'pip freeze > requirements.txt' do?", optionA: "Installs packages from a file", optionB: "Saves a list of all installed packages with their versions to requirements.txt", optionC: "Freezes the Python version", optionD: "Deletes unused packages", correctAnswer: "B", explanation: "pip freeze outputs all installed packages. > redirects the output to requirements.txt for reproducible environments.", difficulty: "EASY" },
            { question: "Should you commit the venv folder to Git?", optionA: "Yes, so others can use it", optionB: "No — it's OS-specific and large. Commit requirements.txt instead", optionC: "Only for production", optionD: "Only the bin folder", correctAnswer: "B", explanation: "Venv folders contain OS-specific binaries and are large. Others recreate the venv from requirements.txt.", difficulty: "EASY" }
          ],
          practice: null, assignment: null
        },
        {
          name: "Testing with pytest",
          slug: "python-pytest",
          reqPractice: false, reqAssignment: false,
          lesson: {
            title: "Testing Python Code with pytest",
            introduction: "pytest is Python's most popular testing framework — more powerful and simpler than the built-in unittest. It auto-discovers test files (test_*.py), uses plain assert statements (no self.assertEqual), and provides fixtures for setup/teardown and parametrize for running tests with different inputs.",
            simpleExplanation: "pytest is like a quality inspector. You write test_* functions that check if your code works correctly using assert statements. If the assert is True, the test passes ✓. If False, pytest shows you exactly what went wrong.",
            whyItIsUsed: "Plain assert instead of self.assertEqual(a, b). Auto-discovery instead of test suites. Fixtures instead of setUp/tearDown classes. Parametrize for multiple test cases. Plugins for coverage, mocking, async, Django, etc.",
            realWorldAnalogy: "Testing is like a pre-flight checklist. Before every flight (deployment), the pilot (developer) checks instruments (tests). Catch problems on the ground, not in the air.",
            syntax: "# test_calculator.py\ndef test_add():\n    assert add(2, 3) == 5\n\ndef test_divide_by_zero():\n    with pytest.raises(ZeroDivisionError):\n        divide(10, 0)\n\n@pytest.fixture\ndef sample_data():\n    return [1, 2, 3, 4, 5]",
            explanation: "Test discovery: pytest finds files named test_*.py and functions named test_*.\n\nassert: Simple Python assert. pytest provides detailed failure messages showing actual vs expected values.\n\nFixtures: Functions that provide test data or setup.\n- @pytest.fixture: declares a fixture.\n- Use as a function parameter: def test_func(my_fixture):\n- scope='module': fixture runs once per module (not per test).\n- conftest.py: shared fixtures accessible to all tests in the directory.\n\n@pytest.mark.parametrize: Run the same test with different inputs.\n@pytest.mark.parametrize('input,expected', [(2,4), (3,9), (4,16)])\ndef test_square(input, expected): assert square(input) == expected\n\npytest.raises: Assert that code raises a specific exception.",
            examples: "Test a User class: fixture creates a test user, tests verify name, email, validation.\nParametrize: test add(a, b) with 5 different input pairs in one test function.",
            codeExamples: "import pytest\n\ndef add(a, b): return a + b\ndef divide(a, b): return a / b\n\n# Basic test\ndef test_add():\n    assert add(2, 3) == 5\n    assert add(-1, 1) == 0\n\n# Exception testing\ndef test_divide_by_zero():\n    with pytest.raises(ZeroDivisionError):\n        divide(10, 0)\n\n# Parametrized test\n@pytest.mark.parametrize('a,b,expected', [\n    (2, 3, 5), (0, 0, 0), (-1, -1, -2), (100, 200, 300)\n])\ndef test_add_params(a, b, expected):\n    assert add(a, b) == expected\n\n# Fixture\n@pytest.fixture\ndef users():\n    return [{'name': 'Alice', 'age': 25}, {'name': 'Bob', 'age': 30}]\n\ndef test_user_count(users):\n    assert len(users) == 2",
            output: "===== 7 passed =====\ntest_add PASSED\ntest_divide_by_zero PASSED\ntest_add_params[2-3-5] PASSED\ntest_add_params[0-0-0] PASSED\ntest_add_params[-1--1--2] PASSED\ntest_add_params[100-200-300] PASSED\ntest_user_count PASSED",
            stepByStep: "1. Install: pip install pytest.\n2. Create test files: test_module.py.\n3. Write test functions: def test_something().\n4. Use assert for verification.\n5. Create fixtures for reusable setup.\n6. Use parametrize for multiple test cases.\n7. Run: pytest (auto-discovers all tests).",
            keyConcepts: "- Auto-discovery: test_*.py files, test_* functions\n- Plain assert for verification\n- @pytest.fixture for setup/data\n- @pytest.mark.parametrize for multiple inputs\n- pytest.raises for exception testing\n- conftest.py for shared fixtures",
            memoryTrick: "pytest = 'assert and go.' No boilerplate classes, no self.assertEqual — just assert.",
            commonMistakes: "1. File not named test_*.py — pytest won't find it.\n2. Function not named test_* — pytest won't run it.\n3. Using == instead of assert: result == 5 doesn't fail on False.\n4. Fixtures with side effects — keep fixtures pure and idempotent.",
            interviewPoints: "Q: pytest vs unittest? A: pytest is simpler (assert vs self.assertEqual), auto-discovers tests, has fixtures and parametrize. unittest requires classes and verbose assertion methods.\nQ: What is a fixture? A: A function that provides test data or setup, injected as a parameter.",
            summary: "- pytest: simple, powerful test framework\n- Auto-discovers test_* files and functions\n- Plain assert for verification\n- Fixtures for reusable setup\n- Parametrize for multiple test cases\n- pytest.raises for exception testing",
            notes: "Run with coverage: pytest --cov=src to see test coverage percentage.",
            resources: "[pytest Docs](https://docs.pytest.org/)"
          },
          mcqs: [
            { question: "How does pytest discover test functions?", optionA: "You must register them manually", optionB: "It finds files named test_*.py and functions named test_*", optionC: "It scans all Python files", optionD: "You run them with python test.py", correctAnswer: "B", explanation: "pytest auto-discovers tests by naming convention: files start with test_ and functions start with test_.", difficulty: "EASY" },
            { question: "What does @pytest.mark.parametrize do?", optionA: "Skips the test", optionB: "Runs the same test function with different input values", optionC: "Parameterizes the fixture", optionD: "Sets test priority", correctAnswer: "B", explanation: "Parametrize runs the test once for each set of inputs, reducing test duplication.", difficulty: "MEDIUM" },
            { question: "How do you test that a function raises an exception?", optionA: "assert raises(Exception)", optionB: "with pytest.raises(ExceptionType): function_call()", optionC: "try/except in the test", optionD: "@pytest.raises(Exception)", correctAnswer: "B", explanation: "pytest.raises as a context manager verifies that the code inside raises the specified exception.", difficulty: "MEDIUM" }
          ],
          practice: null, assignment: null
        }
      ]
    }
  ],
  project: {
    title: "Python CLI Data Processor",
    problemStatement: "Build a command-line tool that reads CSV/JSON data, processes it using OOP and generators, and outputs results with proper error handling and testing.",
    objectives: "Apply Python skills: file I/O, data structures, OOP, generators, API integration, and testing.",
    requirements: "Read CSV/JSON input, filter and transform data, output results in multiple formats, handle errors gracefully, 80%+ test coverage.",
    technologies: "Python, csv, json, requests, pytest, argparse",
    tasks: "1. Create data models as classes with validation.\n2. Build file readers for CSV and JSON.\n3. Implement data processing with generators.\n4. Add CLI interface with argparse.\n5. Integrate external API for data enrichment.\n6. Write pytest tests with fixtures and parametrize.\n7. Generate output in CSV, JSON, and plain text.",
    expectedOutput: "A CLI tool that processes data files, enriches with API data, and outputs results in multiple formats.",
    submissionRequirements: "GitHub repo with README, test coverage report, and usage examples."
  },
  assessment: {
    title: "Python Developer Assessment",
    description: "Test your Python knowledge from basics to applications.",
    passingPercentage: 70,
    questions: [
      { question: "How do you check if x is None?", optionA: "x == None", optionB: "x is None", optionC: "x.isNone()", optionD: "type(x) == None", correctAnswer: "B", explanation: "'is' checks identity. None is a singleton — 'is None' is the Pythonic idiom." },
      { question: "What does *args collect?", optionA: "Keyword arguments", optionB: "Extra positional arguments as a tuple", optionC: "All arguments as a list", optionD: "The function name", correctAnswer: "B", explanation: "*args collects extra positional arguments into a tuple." },
      { question: "How do sets differ from lists?", optionA: "Sets are ordered", optionB: "Sets contain only unique elements and have O(1) membership testing", optionC: "Sets support indexing", optionD: "Lists are faster", correctAnswer: "B", explanation: "Sets use hash tables for O(1) lookup and automatically remove duplicates." },
      { question: "What does yield do?", optionA: "Exits the function", optionB: "Pauses the function and returns a value; resumes on next call", optionC: "Creates a list", optionD: "Raises an error", correctAnswer: "B", explanation: "yield produces one value at a time, saving memory for large sequences." },
      { question: "How do you test exceptions with pytest?", optionA: "assert Exception", optionB: "with pytest.raises(ExceptionType):", optionC: "try/except", optionD: "@raises", correctAnswer: "B", explanation: "pytest.raises context manager verifies the code raises the specified exception." }
    ]
  }
},
{
  name: "Mobile App Developer",
  slug: "mobile-app-developer",
  category: "Software Development",
  description: "Build cross-platform mobile applications — learn architecture patterns, UI components, navigation, APIs, local storage, push notifications, and app store deployment.",
  difficulty: "MEDIUM",
  estimatedTime: "5 Months",
  skills: "Mobile Architecture, UI Components, Navigation, APIs, Local Storage, Push Notifications",
  stages: [
    {
      name: "Stage 1: Mobile Fundamentals",
      concepts: [
        {
          name: "Mobile Architecture MVC/MVVM",
          slug: "mobile-architecture",
          reqPractice: false, reqAssignment: false,
          lesson: {
            title: "Mobile Architecture: MVC vs MVVM",
            introduction: "Mobile apps need structured architecture to manage complexity. MVC (Model-View-Controller) separates data, UI, and logic. MVVM (Model-View-ViewModel) improves this by adding data binding — the ViewModel holds UI state and the View automatically updates when state changes. MVVM is the standard for modern mobile development (SwiftUI, Jetpack Compose, Flutter).",
            simpleExplanation: "MVC is like a restaurant: the kitchen (Model) prepares food, the waiter (Controller) takes orders and delivers food, the dining table (View) displays it. MVVM removes the waiter — the kitchen puts food on a conveyor belt (ViewModel), and the table automatically picks it up (data binding).",
            whyItIsUsed: "Without architecture, all code ends up in one massive file (the 'Massive View Controller' anti-pattern). Architecture separates concerns: Models handle data, Views handle display, ViewModels handle UI logic. This makes code testable, maintainable, and reusable.",
            realWorldAnalogy: "MVVM is like a digital scoreboard at a sports game. The score (ViewModel) changes, and the scoreboard (View) updates automatically. No one manually walks to the board to change numbers — it's data-bound.",
            syntax: "// MVVM Pattern\nclass UserViewModel {\n  users: User[] = [];\n  isLoading: boolean = false;\n  \n  async fetchUsers() {\n    this.isLoading = true;\n    this.users = await api.getUsers();\n    this.isLoading = false;\n    // View automatically updates via data binding\n  }\n}",
            explanation: "MVC:\n- Model: Data and business logic (User, Product objects, API calls)\n- View: UI elements (buttons, text, lists)\n- Controller: Mediates between Model and View, handles user input\nProblem: Controllers become huge ('Massive View Controller')\n\nMVVM:\n- Model: Same as MVC — data and business rules\n- View: UI that observes the ViewModel\n- ViewModel: Holds UI state, transforms Model data for display, handles user actions\n- Data binding: View automatically updates when ViewModel state changes\n\nAdvantages of MVVM:\n1. Testability: ViewModel has no UI dependencies — test with plain unit tests\n2. Separation: View only knows how to display, ViewModel only knows UI state\n3. Reusability: Same ViewModel, different Views (phone vs tablet)\n\nFramework implementations:\n- Android: Jetpack ViewModel + LiveData/StateFlow\n- iOS: SwiftUI @ObservableObject + @Published\n- React Native: Context/Redux + components\n- Flutter: Provider/BLoC pattern",
            examples: "Login screen: LoginViewModel holds email, password, isLoading, errorMessage. View binds to these. When user taps Login, ViewModel calls API, updates isLoading/error, View reflects changes automatically.",
            codeExamples: "// React Native MVVM-like pattern\nfunction useLoginViewModel() {\n  const [email, setEmail] = useState('');\n  const [loading, setLoading] = useState(false);\n  const [error, setError] = useState(null);\n  \n  const login = async () => {\n    setLoading(true);\n    try {\n      await authApi.login(email, password);\n    } catch (e) {\n      setError(e.message);\n    } finally {\n      setLoading(false);\n    }\n  };\n  return { email, setEmail, loading, error, login };\n}\n\n// View just binds\nfunction LoginScreen() {\n  const vm = useLoginViewModel();\n  return loading ? <Spinner /> : <LoginForm {...vm} />;\n}",
            output: "View shows spinner while loading, error message on failure, navigates on success — all driven by ViewModel state.",
            stepByStep: "1. Identify the data your screen needs (Model).\n2. Create a ViewModel that holds UI state.\n3. ViewModel fetches/transforms data from Model.\n4. View binds to ViewModel properties.\n5. User actions call ViewModel methods.\n6. ViewModel updates state → View auto-updates.",
            keyConcepts: "- MVC: Model-View-Controller (controller gets bloated)\n- MVVM: Model-View-ViewModel (data binding)\n- ViewModel holds UI state, no UI dependencies\n- Data binding: View auto-updates on state change\n- Testability: ViewModel tested without UI\n- Separation of concerns",
            memoryTrick: "MVVM: The ViewModel is the middle layer between data (Model) and display (View). It transforms, not presents.",
            commonMistakes: "1. Putting API calls in the View — breaks separation.\n2. Making ViewModel depend on View framework classes — kills testability.\n3. Massive ViewModel — split into smaller ViewModels per feature.\n4. Not observing state changes — View shows stale data.",
            interviewPoints: "Q: MVC vs MVVM? A: MVC uses a Controller that directly manages View. MVVM uses a ViewModel with data binding — View observes state changes automatically.\nQ: Why is MVVM more testable? A: ViewModel has no UI dependencies. You can test it with plain unit tests — no UI framework needed.",
            summary: "- MVC: Controller mediates Model-View (gets bloated)\n- MVVM: ViewModel holds state, View binds to it\n- Data binding: automatic UI updates on state change\n- ViewModel is testable without UI\n- Standard in modern mobile: SwiftUI, Compose, Flutter\n- Keep ViewModels focused on one screen/feature",
            notes: "Other patterns: MVI (Model-View-Intent) adds unidirectional data flow. BLoC (Business Logic Component) is Flutter's equivalent.",
            resources: "[Android Architecture Guide](https://developer.android.com/topic/architecture)"
          },
          mcqs: [
            { question: "What is the main advantage of MVVM over MVC?", optionA: "MVVM is faster", optionB: "MVVM uses data binding so the View auto-updates when state changes, and the ViewModel is testable without UI", optionC: "MVC doesn't support mobile", optionD: "MVVM has fewer files", correctAnswer: "B", explanation: "MVVM's data binding eliminates manual View updates. The ViewModel has no UI dependencies, making it easy to unit test.", difficulty: "MEDIUM" },
            { question: "What is the 'Massive View Controller' problem?", optionA: "Too many views", optionB: "In MVC, controllers accumulate too much logic (UI, business, navigation) becoming unmaintainably large", optionC: "Views are too complex", optionD: "Too many controllers", correctAnswer: "B", explanation: "Without proper separation, MVC controllers handle everything — data fetching, UI updates, navigation, validation — growing to thousands of lines.", difficulty: "MEDIUM" },
            { question: "In MVVM, what does the ViewModel contain?", optionA: "UI layout code", optionB: "UI state, data transformation, and user action handlers — no UI framework dependencies", optionC: "Database queries", optionD: "Network code only", correctAnswer: "B", explanation: "ViewModel holds the state the View needs (loading, data, errors) and methods for user actions. It never imports UI framework classes.", difficulty: "EASY" }
          ],
          practice: null, assignment: null
        },
        {
          name: "UI Components & Layouts",
          slug: "mobile-ui-components",
          reqPractice: false, reqAssignment: false,
          lesson: {
            title: "Mobile UI Components & Layouts",
            introduction: "Mobile UIs are built from composable components: text, images, buttons, text inputs, lists (FlatList/RecyclerView), and containers. Layout systems like Flexbox (React Native) or ConstraintLayout (Android) position these components. Lists are the most critical — scrolling thousands of items efficiently requires virtualization.",
            simpleExplanation: "Mobile UI is built like Lego. Small pieces (Text, Button, Image) snap together inside containers (View/Column/Row). Layout is how you arrange the Lego — in a row, column, or grid. Lists are special — they only build the Lego pieces visible on screen, not all 10,000.",
            whyItIsUsed: "Users interact with mobile apps through touch — buttons must be at least 44×44 points, text must be readable, lists must scroll smoothly at 60fps. Understanding components and layout is essential for building usable mobile interfaces.",
            realWorldAnalogy: "A mobile layout is like arranging items in a display window. You have a fixed space (screen), and you need to arrange products (components) in rows and columns, with proper spacing, ensuring everything is visible and touchable.",
            syntax: "// React Native example\n<View style={{ flex: 1, padding: 16 }}>\n  <Text style={{ fontSize: 24 }}>Hello</Text>\n  <TextInput placeholder='Enter name' />\n  <FlatList\n    data={items}\n    renderItem={({ item }) => <Text>{item.name}</Text>}\n    keyExtractor={item => item.id}\n  />\n</View>",
            explanation: "Core components:\n- View: container (like div in HTML)\n- Text: display text (cannot be bare — must wrap in <Text>)\n- Image: display images (source={{ uri: url }})\n- TextInput: text input field\n- TouchableOpacity/Pressable: touchable button wrappers\n- ScrollView: scrollable container (loads ALL children — bad for long lists)\n- FlatList: virtualized list (only renders visible items — efficient)\n\nFlexbox layout:\n- flexDirection: 'column' (default) or 'row'\n- justifyContent: main axis (space-between, center, flex-end)\n- alignItems: cross axis (center, stretch, flex-start)\n- flex: 1 — fill available space\n- padding/margin for spacing\n\nRecyclerView (Android) / FlatList (React Native):\n- Virtualizes: only renders items on screen + small buffer\n- keyExtractor: unique key per item (like React's key prop)\n- Handles thousands of items at 60fps",
            examples: "A contact list: FlatList renders 1000 contacts but only creates ~15 visible rows. As you scroll, items off-screen are recycled and reused for new items entering the screen.",
            codeExamples: "// Card layout with Flexbox\nconst Card = ({ title, subtitle }) => (\n  <View style={{\n    flexDirection: 'row',\n    alignItems: 'center',\n    padding: 16,\n    backgroundColor: '#fff',\n    borderRadius: 8,\n    marginBottom: 8,\n  }}>\n    <Image source={{ uri: avatar }} style={{ width: 48, height: 48, borderRadius: 24 }} />\n    <View style={{ marginLeft: 12, flex: 1 }}>\n      <Text style={{ fontSize: 16, fontWeight: 'bold' }}>{title}</Text>\n      <Text style={{ color: '#666' }}>{subtitle}</Text>\n    </View>\n  </View>\n);",
            output: "A card with avatar on the left, title and subtitle stacked on the right, filling available width.",
            stepByStep: "1. Choose components: Text, Image, TextInput, FlatList.\n2. Wrap in View containers.\n3. Use Flexbox for layout (flexDirection, justifyContent, alignItems).\n4. Use FlatList (not ScrollView) for long lists.\n5. Set minHitArea of 44×44 for touch targets.\n6. Test on different screen sizes.",
            keyConcepts: "- View: container, Text: display text\n- FlatList: virtualized list for performance\n- Flexbox: flexDirection, justifyContent, alignItems\n- flex: 1 to fill available space\n- Touch targets: minimum 44×44 points\n- ScrollView for short content, FlatList for long lists",
            memoryTrick: "FlatList = Flat out faster for long lists. ScrollView loads everything. FlatList loads only what you see.",
            commonMistakes: "1. Using ScrollView for 100+ items — loads all, kills performance. Use FlatList.\n2. Missing keyExtractor in FlatList — causes rendering bugs.\n3. Touch targets smaller than 44×44 — users can't tap accurately.\n4. Hardcoded dimensions — breaks on different screen sizes. Use flex.",
            interviewPoints: "Q: FlatList vs ScrollView? A: FlatList virtualizes — only renders visible items. ScrollView renders ALL children. Use FlatList for long lists.\nQ: How does Flexbox work in mobile? A: Same as web but default flexDirection is 'column' (vertical). justifyContent = main axis, alignItems = cross axis.",
            summary: "- Compose UIs from basic components\n- Flexbox for layout (column default on mobile)\n- FlatList for efficient long lists (virtualized)\n- Minimum 44×44 touch targets\n- flex: 1 to fill available space\n- Test on multiple screen sizes",
            notes: "React Native uses Flexbox. Flutter uses Row/Column/Stack. SwiftUI uses HStack/VStack/ZStack. Same concepts, different syntax.",
            resources: "[React Native Components](https://reactnative.dev/docs/components-and-apis)"
          },
          mcqs: [
            { question: "Why should you use FlatList instead of ScrollView for long lists?", optionA: "FlatList has better styling", optionB: "FlatList virtualizes — only renders items currently visible on screen, saving memory and maintaining 60fps", optionC: "ScrollView doesn't support scrolling", optionD: "FlatList loads data faster", correctAnswer: "B", explanation: "ScrollView renders ALL children immediately (1000 items = 1000 rendered). FlatList only renders ~15 visible items and recycles them during scroll.", difficulty: "EASY" },
            { question: "What is the default flexDirection in React Native?", optionA: "row (horizontal)", optionB: "column (vertical)", optionC: "grid", optionD: "absolute", correctAnswer: "B", explanation: "Unlike web CSS (default row), React Native defaults to column — items stack vertically. This matches mobile's natural vertical scroll.", difficulty: "MEDIUM" },
            { question: "What is the minimum recommended touch target size on mobile?", optionA: "20×20 points", optionB: "44×44 points", optionC: "100×100 points", optionD: "No minimum", correctAnswer: "B", explanation: "Apple's Human Interface Guidelines recommend 44×44 points minimum. Smaller targets cause accidental taps and frustration.", difficulty: "EASY" }
          ],
          practice: null, assignment: null
        },
        {
          name: "Navigation Patterns",
          slug: "mobile-navigation",
          reqPractice: false, reqAssignment: false,
          lesson: {
            title: "Mobile Navigation Patterns",
            introduction: "Mobile navigation determines how users move between screens. The three primary patterns are stack navigation (push/pop like browser history), tab navigation (bottom tabs for top-level sections), and drawer navigation (hamburger menu sidebar). Deep linking allows external URLs to open specific screens.",
            simpleExplanation: "Stack navigation is like a stack of cards — you put a new card on top (push) and remove it to go back (pop). Tab navigation is like TV channels — switch instantly. Drawer navigation is like a hidden closet door that slides out.",
            whyItIsUsed: "Users expect consistent navigation: Back button goes to previous screen (stack), tabs switch sections without losing state, deep links open the app to specific content from notifications or web links.",
            realWorldAnalogy: "Stack: Like floors in an elevator — you go up (push screens), and the back button takes you down one floor (pop). Tabs: Like radio presets — instant switching between saved stations.",
            syntax: "// React Navigation (React Native)\nconst Stack = createStackNavigator();\nconst Tab = createBottomTabNavigator();\n\n<Stack.Navigator>\n  <Stack.Screen name='Home' component={HomeScreen} />\n  <Stack.Screen name='Profile' component={ProfileScreen} />\n</Stack.Navigator>\n\n<Tab.Navigator>\n  <Tab.Screen name='Feed' component={FeedStack} />\n  <Tab.Screen name='Search' component={SearchScreen} />\n</Tab.Navigator>",
            explanation: "Stack Navigator:\n- Push: navigate('Profile', { userId: 42 }) — adds screen on top\n- Pop: goBack() — removes top screen\n- Passing data: route.params.userId\n- Natural back button behavior\n\nTab Navigator:\n- Bottom tabs for 3-5 top-level sections\n- Each tab maintains its own navigation state\n- Tab switching doesn't reset stack history\n\nDrawer Navigator:\n- Side menu for secondary navigation\n- Opens with swipe from edge or hamburger icon\n- Good for settings, profile, help\n\nDeep Linking:\n- URL scheme: myapp://profile/42 → opens Profile screen with userId 42\n- Universal links: https://myapp.com/profile/42 → opens in app or web\n- Used by notifications, email links, social media shares\n\nPassing data: navigation.navigate('Screen', { param: value }). Read with route.params.param.",
            examples: "E-commerce app: Tab Navigator (Home, Categories, Cart, Profile). Each tab has its own Stack Navigator. Home → Product Detail (push) → Back (pop). Deep link: myapp://product/42 opens product detail.",
            codeExamples: "// Nested navigation: Tabs with Stacks\nfunction HomeStack() {\n  return (\n    <Stack.Navigator>\n      <Stack.Screen name='Feed' component={FeedScreen} />\n      <Stack.Screen name='Detail' component={DetailScreen} />\n    </Stack.Navigator>\n  );\n}\n\nfunction App() {\n  return (\n    <Tab.Navigator>\n      <Tab.Screen name='Home' component={HomeStack} />\n      <Tab.Screen name='Profile' component={ProfileScreen} />\n    </Tab.Navigator>\n  );\n}\n\n// Navigate with params\nnavigation.navigate('Detail', { itemId: 42 });\n// Read params\nconst { itemId } = route.params;",
            output: "Tabs at bottom: Home | Profile. Tapping an item pushes Detail screen on the Home stack. Back returns to Feed. Switching to Profile tab preserves Home's stack state.",
            stepByStep: "1. Choose primary navigation: Tabs for 3-5 main sections.\n2. Add Stack Navigator within each tab for drill-down.\n3. Use Drawer for secondary navigation (settings, help).\n4. Pass data via route params.\n5. Configure deep links for external access.\n6. Handle back button behavior on Android.",
            keyConcepts: "- Stack: push/pop screen history\n- Tabs: instant section switching (3-5 tabs)\n- Drawer: side menu for secondary nav\n- Nested navigation: tabs containing stacks\n- Deep linking: URLs open specific screens\n- route.params for passing data",
            memoryTrick: "Navigation types: Stack (history), Tabs (sections), Drawer (menu). STD — the Standard three.",
            commonMistakes: "1. Too many tabs (>5) — cluttered, hard to tap.\n2. Resetting tab state on switch — users lose their place.\n3. Not handling Android back button — app should navigate back, not exit.\n4. Deep links not tested — broken links frustrate users.",
            interviewPoints: "Q: When to use Stack vs Tab navigation? A: Tabs for top-level sections (Home, Search, Profile). Stack within tabs for drilling into details (Feed → Item Detail).\nQ: What is deep linking? A: Opening a specific screen in the app via a URL (from notification, email, or web link).",
            summary: "- Stack: push/pop for screen history\n- Tabs: bottom tabs for main sections\n- Drawer: side menu for secondary items\n- Nest Stacks inside Tabs for drill-down\n- Deep linking for external navigation\n- Pass data via route.params",
            notes: "React Navigation is the standard for React Native. Flutter uses Navigator 2.0 or go_router.",
            resources: "[React Navigation Docs](https://reactnavigation.org/)"
          },
          mcqs: [
            { question: "What does stack navigation's 'push' do?", optionA: "Replaces the current screen", optionB: "Adds a new screen on top of the current one, preserving history", optionC: "Opens a new tab", optionD: "Closes the app", correctAnswer: "B", explanation: "Push adds a screen to the navigation stack. The back button pops (removes) the top screen, returning to the previous one.", difficulty: "EASY" },
            { question: "How many bottom tabs are recommended maximum?", optionA: "10", optionB: "5", optionC: "3", optionD: "No limit", correctAnswer: "B", explanation: "More than 5 tabs becomes cluttered and hard to tap. Use a drawer for additional sections.", difficulty: "EASY" },
            { question: "What is deep linking in mobile apps?", optionA: "Linking to deep pages in a website", optionB: "Opening a specific screen inside the app via an external URL", optionC: "Linking two apps together", optionD: "Deep copying navigation state", correctAnswer: "B", explanation: "Deep links like myapp://profile/42 or https://myapp.com/profile/42 open the app directly to the Profile screen with the specified ID.", difficulty: "MEDIUM" }
          ],
          practice: null, assignment: null
        }
      ]
    },
    {
      name: "Stage 2: Data & Networking",
      concepts: [
        {
          name: "State Management",
          slug: "mobile-state-management",
          reqPractice: false, reqAssignment: false,
          lesson: {
            title: "Mobile State Management",
            introduction: "State management is how mobile apps store and share data between components/screens. Local state lives in a single component (useState). Global state (user session, theme, cart) needs to be accessible app-wide using patterns like Context API, Redux, Provider, or BLoC.",
            simpleExplanation: "Local state is like a sticky note on YOUR desk — only you see it. Global state is like a whiteboard in the office — everyone can read and update it. State management decides what goes on sticky notes vs the whiteboard.",
            whyItIsUsed: "Without centralized state, you'd pass data through 10 levels of components (prop drilling). State management libraries provide a single source of truth that any component can access and update, keeping the UI consistent.",
            realWorldAnalogy: "A restaurant's order system: Local state is the waiter's notepad (per-table). Global state is the kitchen display system — all waiters submit orders, all cooks see them. One source of truth prevents duplicate/lost orders.",
            syntax: "// React Context (React Native)\nconst CartContext = createContext();\n\nfunction CartProvider({ children }) {\n  const [items, setItems] = useState([]);\n  const addItem = (item) => setItems(prev => [...prev, item]);\n  return <CartContext.Provider value={{ items, addItem }}>{children}</CartContext.Provider>;\n}\n\nconst useCart = () => useContext(CartContext);",
            explanation: "State types:\n- UI state: loading spinners, form inputs, modal visibility — local\n- App state: user session, theme, language — global\n- Server state: API data, cache — often managed by react-query/SWR\n\nPatterns:\n1. Context API: Built-in React. Good for theme, auth. Re-renders all consumers on change.\n2. Redux: Centralized store with actions and reducers. Predictable state updates. Good for complex apps.\n3. Zustand: Lightweight alternative to Redux. Simpler API.\n4. Provider (Flutter): InheritedWidget wrapper. ChangeNotifier for reactive updates.\n5. BLoC (Flutter): Business Logic Component. Uses streams for reactive state.\n\nReactive updates: When global state changes, all subscribed components automatically re-render with the new data. No manual DOM/view updates needed.",
            examples: "Shopping cart: CartProvider wraps the app. ProductScreen calls addItem(). CartScreen reads items. Both stay in sync automatically.",
            codeExamples: "// Zustand store (simpler than Redux)\nimport { create } from 'zustand';\n\nconst useStore = create((set) => ({\n  user: null,\n  cart: [],\n  login: (user) => set({ user }),\n  addToCart: (item) => set((state) => ({ cart: [...state.cart, item] })),\n  clearCart: () => set({ cart: [] }),\n}));\n\n// Any component\nfunction CartBadge() {\n  const count = useStore(state => state.cart.length);\n  return <Text>{count}</Text>;\n}",
            output: "CartBadge automatically shows updated count whenever items are added to cart from any screen.",
            stepByStep: "1. Keep UI state local (loading, form inputs).\n2. Identify shared state (user, cart, theme).\n3. Choose a state management solution.\n4. Create a global store/provider.\n5. Subscribe components to needed state slices.\n6. Dispatch actions/mutations to update state.",
            keyConcepts: "- Local state: component-specific (useState)\n- Global state: app-wide (Context, Redux, Zustand)\n- Single source of truth\n- Reactive: components auto-update on state change\n- Server state: API data (react-query)\n- Actions/mutations update the store",
            memoryTrick: "State location rule: 'If only one component needs it, keep it local. If two+ screens need it, go global.'",
            commonMistakes: "1. Putting everything in global state — most state should be local.\n2. Context API for frequently changing state — causes unnecessary re-renders.\n3. Mutating state directly — always create new objects/arrays.\n4. Not separating server state from UI state — use react-query for API data.",
            interviewPoints: "Q: When would you use Redux vs Context? A: Context for low-frequency global data (theme, auth). Redux for complex, frequently changing state with many actions.\nQ: What is the single source of truth principle? A: All shared data lives in one place. Components read from it. No duplicate state that can get out of sync.",
            summary: "- Local state for component-specific data\n- Global state for app-wide shared data\n- Context: simple global state, few updates\n- Redux/Zustand: complex state, many actions\n- Single source of truth prevents sync issues\n- Reactive: UI auto-updates on state change",
            notes: "react-query/TanStack Query is increasingly replacing Redux for server state — it handles caching, refetching, and loading states automatically.",
            resources: "[Redux Docs](https://redux.js.org/)"
          },
          mcqs: [
            { question: "When should state be global vs local?", optionA: "Always global", optionB: "Global when multiple screens need it (user, cart); local when only one component uses it", optionC: "Always local", optionD: "Global only for performance", correctAnswer: "B", explanation: "Most state should be local. Only data shared across screens (user session, cart, theme) needs to be global.", difficulty: "EASY" },
            { question: "What is the 'single source of truth' principle?", optionA: "One database only", optionB: "All shared data lives in one centralized store; components read from it — no duplicate state", optionC: "One developer manages state", optionD: "Only one component can update state", correctAnswer: "B", explanation: "One store holds the authoritative state. Components read from it. No duplicated data that can get out of sync.", difficulty: "MEDIUM" },
            { question: "Why is Context API problematic for frequently changing state?", optionA: "It doesn't support updates", optionB: "Every consumer re-renders when the context value changes, even if they don't use the changed property", optionC: "It's deprecated", optionD: "It only works with class components", correctAnswer: "B", explanation: "Context triggers re-renders on ALL consumers when any part of the value changes. For frequent updates, this causes performance issues.", difficulty: "HARD" }
          ],
          practice: null, assignment: null
        },
        {
          name: "API Integration",
          slug: "mobile-api-integration",
          reqPractice: true, reqAssignment: false,
          lesson: {
            title: "Mobile API Integration",
            introduction: "Mobile apps communicate with servers via HTTP APIs. Network calls are asynchronous — the app must handle loading, success, and error states while keeping the UI responsive. Response caching, retry logic, and offline support are essential for mobile (unreliable network).",
            simpleExplanation: "Fetching data from an API is like ordering food delivery. You place the order (request), wait (loading state), receive food (success) or get a 'restaurant closed' message (error). Meanwhile, you can do other things (async) — you don't freeze at the door.",
            whyItIsUsed: "Almost every mobile app fetches data from servers. Users expect responsive UIs during network calls, graceful error handling when offline, and cached data that loads instantly on return visits.",
            realWorldAnalogy: "Like checking email on your phone: Show cached emails instantly (cache), fetch new ones in background (API call), show spinner on pull-to-refresh (loading state), show 'No connection' banner when offline (error state).",
            syntax: "// React Native fetch\nasync function getUsers() {\n  try {\n    const res = await fetch('https://api.example.com/users');\n    if (!res.ok) throw new Error(`HTTP ${res.status}`);\n    return await res.json();\n  } catch (err) {\n    console.error('API Error:', err);\n    throw err;\n  }\n}",
            explanation: "Three UI states for API calls:\n1. Loading: Show spinner/skeleton while fetching\n2. Success: Display data\n3. Error: Show error message with retry button\n\nfetch API: Built-in. fetch(url, { method, headers, body }).\naxios: Popular library with interceptors, auto JSON parsing, timeouts.\n\nBest practices:\n- Always set timeout (prevent hanging)\n- Show loading indicators (user knows something is happening)\n- Cache responses (show stale data while refreshing)\n- Handle offline (check connectivity, queue requests)\n- Retry on network errors (with exponential backoff)\n\nAuthentication: Send token in headers:\nfetch(url, { headers: { 'Authorization': 'Bearer ' + token } })\n\nRefresh token flow: Access token expires → intercept 401 → use refresh token to get new access token → retry original request.",
            examples: "User list screen: Mount → show skeleton → fetch users → show list OR show error with retry button.\nPull to refresh: User pulls down → refetch → update list.",
            codeExamples: "// Custom hook with loading/error states\nfunction useApi(url) {\n  const [data, setData] = useState(null);\n  const [loading, setLoading] = useState(true);\n  const [error, setError] = useState(null);\n  \n  const fetchData = async () => {\n    setLoading(true);\n    setError(null);\n    try {\n      const res = await fetch(url);\n      if (!res.ok) throw new Error('Failed');\n      setData(await res.json());\n    } catch (err) {\n      setError(err.message);\n    } finally {\n      setLoading(false);\n    }\n  };\n  \n  useEffect(() => { fetchData(); }, [url]);\n  return { data, loading, error, retry: fetchData };\n}",
            output: "loading=true → spinner shown\nloading=false, data=[...] → list shown\nloading=false, error='Failed' → error message with retry button",
            stepByStep: "1. Create API service functions.\n2. Handle 3 states: loading, success, error.\n3. Show appropriate UI for each state.\n4. Set request timeouts.\n5. Add retry logic for failures.\n6. Cache responses for instant display.\n7. Handle offline mode.",
            keyConcepts: "- Three states: loading, success, error\n- Always show loading indicators\n- Set timeouts to prevent hanging\n- Cache for instant display\n- Retry with backoff on failure\n- Refresh tokens for auth",
            memoryTrick: "API states: LSE — Loading, Success, Error. Every API call needs all three handled.",
            commonMistakes: "1. Not showing loading state — user thinks app is frozen.\n2. Not handling errors — app crashes on network failure.\n3. No timeout — request hangs forever on slow network.\n4. Not caching — every visit starts with a blank screen.",
            interviewPoints: "Q: How do you handle API errors on mobile? A: Show error state with retry button. Log errors. Implement retry with exponential backoff.\nQ: What is optimistic update? A: Update the UI immediately before the API confirms success. Revert if the API call fails. Makes the app feel instant.",
            summary: "- Handle loading, success, and error states\n- Show loading indicators during network calls\n- Cache responses for instant display\n- Retry failed requests with backoff\n- Set timeouts to prevent hanging\n- Refresh tokens for expired auth",
            notes: "TanStack Query (react-query) handles loading/error/caching/retry automatically — highly recommended for React Native.",
            resources: "[React Query](https://tanstack.com/query/latest)"
          },
          mcqs: [
            { question: "What three states should every API call handle?", optionA: "Fast, slow, error", optionB: "Loading, success, and error", optionC: "Request, response, done", optionD: "GET, POST, DELETE", correctAnswer: "B", explanation: "Every API call transitions through: loading (show spinner) → success (show data) OR error (show error with retry).", difficulty: "EASY" },
            { question: "Why is response caching important on mobile?", optionA: "It reduces server costs", optionB: "Users see instant data on return visits instead of waiting for network; also works when offline", optionC: "It prevents errors", optionD: "It makes the code simpler", correctAnswer: "B", explanation: "Cached data displays immediately. The app can then fetch fresh data in the background. Essential for poor network conditions.", difficulty: "MEDIUM" },
            { question: "What is exponential backoff for retries?", optionA: "Retrying immediately", optionB: "Increasing the wait time between retries (1s, 2s, 4s, 8s) to avoid overwhelming a struggling server", optionC: "Decreasing retry attempts", optionD: "Retrying on a different server", correctAnswer: "B", explanation: "Exponential backoff doubles the wait between retries: 1s → 2s → 4s. Prevents hammering a server that's already under load.", difficulty: "MEDIUM" }
          ],
          practice: { title: "API Integration with States", description: "Build a screen that fetches a list from an API, handles loading/error states, implements pull-to-refresh, and caches the last successful response.", difficulty: "MEDIUM", topic: "Mobile Networking", input: "API endpoint URL", output: "List with loading, error, and refresh states", examples: "Loading → Spinner, Error → message + retry, Success → FlatList", expectedBehavior: "All three states handled with proper UI", constraints: "Must handle offline and slow network", sourceType: "NATIVE", isLeetCode: false },
          assignment: null
        },
        {
          name: "Local Storage & Offline",
          slug: "mobile-local-storage",
          reqPractice: false, reqAssignment: false,
          lesson: {
            title: "Local Storage & Offline Mode",
            introduction: "Mobile apps need local data storage for user preferences, auth tokens, cached data, and offline functionality. Options range from simple key-value stores (AsyncStorage/SharedPreferences) to full local databases (SQLite/Realm). Offline-first architecture shows cached data immediately and syncs when connectivity returns.",
            simpleExplanation: "Local storage is like a notebook in your pocket. Even without internet (no calling anyone), you can read your notes (cached data). When you're back online, you sync your notes with the shared notebook (server). Key-value storage is a sticky note. SQLite is a full notebook with pages and indexes.",
            whyItIsUsed: "Mobile networks are unreliable — users enter tunnels, elevators, and areas with no signal. Apps that crash or show blank screens offline are unacceptable. Local storage enables offline reading, form draft saving, and instant app launches.",
            realWorldAnalogy: "Like a map app: It downloads map tiles locally. When offline, you can still navigate using cached maps. When back online, it refreshes with latest traffic data.",
            syntax: "// AsyncStorage (React Native)\nawait AsyncStorage.setItem('token', 'abc123');\nconst token = await AsyncStorage.getItem('token');\nawait AsyncStorage.removeItem('token');\n\n// SQLite for structured data\ndb.transaction(tx => {\n  tx.executeSql('SELECT * FROM tasks WHERE completed = ?', [0]);\n});",
            explanation: "Storage options:\n1. Key-Value (AsyncStorage / SharedPreferences): Simple pairs. Good for settings, tokens, small data. String values only — JSON.stringify for objects.\n\n2. SQLite: Full relational database on device. Good for structured data, complex queries, large datasets. Shared across platforms.\n\n3. Realm: Object-oriented mobile database. Easier than SQLite, supports reactive queries and sync.\n\nOffline-first architecture:\n1. Display cached data immediately on app launch.\n2. Fetch fresh data in background.\n3. Update UI when fresh data arrives.\n4. Queue writes (new posts, edits) when offline.\n5. Sync queued writes when connectivity returns.\n6. Handle conflicts (server vs local edits).\n\nToken storage: Use secure storage (Keychain iOS, Keystore Android) for auth tokens — not regular AsyncStorage.",
            examples: "News app: Cache articles in SQLite. Show cached articles instantly. Fetch new articles in background. Mark offline changes (bookmarks) and sync later.",
            codeExamples: "// Offline-first data loading\nasync function loadArticles() {\n  // 1. Show cached data immediately\n  const cached = await AsyncStorage.getItem('articles');\n  if (cached) setArticles(JSON.parse(cached));\n  \n  // 2. Fetch fresh data in background\n  try {\n    const res = await fetch('https://api.example.com/articles');\n    const fresh = await res.json();\n    setArticles(fresh);\n    await AsyncStorage.setItem('articles', JSON.stringify(fresh));\n  } catch (err) {\n    if (!cached) setError('No data available offline');\n  }\n}",
            output: "App opens → cached articles show instantly → fresh articles replace them seamlessly when network responds.",
            stepByStep: "1. Choose storage by complexity: key-value for simple, SQLite for complex.\n2. Cache API responses locally after each fetch.\n3. On app launch, show cached data first.\n4. Fetch fresh data in background.\n5. Queue offline writes for later sync.\n6. Use secure storage for auth tokens.",
            keyConcepts: "- Key-value: simple settings, tokens\n- SQLite: structured data, complex queries\n- Offline-first: cache first, fetch second\n- Queue offline writes for sync\n- Secure storage for sensitive data\n- JSON.stringify/parse for complex values",
            memoryTrick: "Offline-first: Show stale, fetch fresh. SF — like San Francisco, always foggy (cached) until the sun breaks through (fresh data).",
            commonMistakes: "1. Storing tokens in AsyncStorage — not encrypted. Use secure storage.\n2. Not JSON.stringify-ing objects — AsyncStorage stores strings only.\n3. No cache invalidation — stale data lingers forever.\n4. Not handling storage full errors on low-end devices.",
            interviewPoints: "Q: What is offline-first architecture? A: Show cached data immediately, fetch fresh data in background, queue offline writes for later sync.\nQ: AsyncStorage vs SQLite? A: AsyncStorage for simple key-value (settings, tokens). SQLite for structured data with queries (thousands of records).",
            summary: "- AsyncStorage: key-value for simple data\n- SQLite: full database for structured data\n- Offline-first: show cached, fetch fresh\n- Queue offline writes for later sync\n- Secure storage for tokens\n- JSON.stringify for complex values",
            notes: "MMKV is a faster alternative to AsyncStorage for React Native — synchronous and 30x faster.",
            resources: "[AsyncStorage Docs](https://react-native-async-storage.github.io/async-storage/)"
          },
          mcqs: [
            { question: "When should you use SQLite over AsyncStorage/SharedPreferences?", optionA: "For storing user tokens", optionB: "When you need to store structured data with relationships and perform complex queries", optionC: "For small key-value pairs", optionD: "Never — AsyncStorage is always sufficient", correctAnswer: "B", explanation: "SQLite provides a full relational database with tables, indexes, and SQL queries. AsyncStorage is just key-value — fine for settings, not for structured data.", difficulty: "MEDIUM" },
            { question: "What is offline-first architecture?", optionA: "The app only works offline", optionB: "Show cached data immediately on launch, fetch fresh data in background, sync offline changes later", optionC: "Block the app until online", optionD: "Download all server data on first install", correctAnswer: "B", explanation: "Offline-first prioritizes showing cached data instantly. Fresh data replaces it when available. Offline changes are queued and synced when connectivity returns.", difficulty: "MEDIUM" },
            { question: "Where should auth tokens be stored on mobile?", optionA: "AsyncStorage", optionB: "Secure storage (Keychain on iOS, Keystore on Android)", optionC: "localStorage", optionD: "In a global variable", correctAnswer: "B", explanation: "Secure storage encrypts data at the OS level. AsyncStorage stores plaintext — readable if the device is compromised.", difficulty: "EASY" }
          ],
          practice: null, assignment: null
        }
      ]
    },
    {
      name: "Stage 3: Release & Polish",
      concepts: [
        {
          name: "Push Notifications",
          slug: "mobile-push-notifications",
          reqPractice: false, reqAssignment: false,
          lesson: {
            title: "Push Notifications on Mobile",
            introduction: "Push notifications alert users even when the app is closed. They're powered by platform services: Firebase Cloud Messaging (FCM) for Android and Apple Push Notification service (APNs) for iOS. The server sends a message to FCM/APNs, which delivers it to the user's device.",
            simpleExplanation: "Push notifications are like text messages from your app. Even when the app is sleeping (closed), the postal service (FCM/APNs) delivers a letter (notification) to your mailbox (device). The user sees it on their lock screen.",
            whyItIsUsed: "Re-engagement: Push notifications bring users back to the app. Use cases: new messages, order updates, breaking news, reminders, promotions. Apps with push notifications have 88% higher engagement.",
            realWorldAnalogy: "Like a hotel front desk calling your room: you don't have to be in the lobby (app open) — they reach you in your room (device) via the phone system (FCM/APNs).",
            syntax: "// Server sends notification\nconst message = {\n  notification: { title: 'New Order', body: 'Order #123 shipped!' },\n  data: { orderId: '123', type: 'order_update' },\n  token: deviceToken  // unique device identifier\n};\nawait admin.messaging().send(message);",
            explanation: "Flow:\n1. App registers with FCM/APNs → receives a unique device token.\n2. App sends token to your backend server.\n3. When an event occurs (new message, order update), server sends notification to FCM/APNs with the device token.\n4. FCM/APNs delivers notification to the device.\n5. Device shows notification on lock screen / notification center.\n\nNotification types:\n- Foreground: App is open. Handle in-app (show banner, update badge).\n- Background: App is closed/minimized. OS shows system notification.\n- Silent/data-only: No visible notification. App processes data in background.\n\nNotification channels (Android 8+): Categories like 'Messages', 'Promotions', 'Orders'. Users can disable specific channels.\n\nBest practices:\n- Ask permission at the right time (not on first launch)\n- Send relevant, timely notifications\n- Allow users to control notification types\n- Include action buttons (Reply, Mark as Read)",
            examples: "Chat app: New message → server sends push → user sees 'Alice: Hey!' on lock screen → taps → opens chat with Alice.\nE-commerce: Order shipped → push with tracking link → user taps → opens order tracking.",
            codeExamples: "// React Native (using react-native-firebase)\nimport messaging from '@react-native-firebase/messaging';\n\n// Request permission\nconst authStatus = await messaging().requestPermission();\nconst enabled = authStatus === messaging.AuthorizationStatus.AUTHORIZED;\n\n// Get device token\nconst token = await messaging().getToken();\n// Send token to your backend: api.registerDevice(token)\n\n// Handle foreground notifications\nmessaging().onMessage(async remoteMessage => {\n  Alert.alert(remoteMessage.notification.title, remoteMessage.notification.body);\n});\n\n// Handle background notification tap\nmessaging().onNotificationOpenedApp(remoteMessage => {\n  navigation.navigate('Order', { id: remoteMessage.data.orderId });\n});",
            output: "Permission granted → token: 'abc123...'\nForeground: Alert shown in-app\nBackground tap: Navigates to Order screen",
            stepByStep: "1. Set up Firebase Cloud Messaging.\n2. Request notification permission from user.\n3. Get device token and send to your server.\n4. Server sends notifications via FCM API.\n5. Handle foreground notifications in-app.\n6. Handle background tap → navigate to relevant screen.\n7. Set up notification channels for Android.",
            keyConcepts: "- FCM (Android) / APNs (iOS): delivery services\n- Device token: unique identifier per device\n- Foreground: handle in-app\n- Background: OS shows system notification\n- Silent/data-only: process without showing\n- Request permission appropriately",
            memoryTrick: "Notification flow: Event → Server → FCM/APNs → Device → User. E-S-F-D-U.",
            commonMistakes: "1. Requesting permission on first launch — users deny. Ask in context (e.g., after first message).\n2. Too many notifications — users disable them entirely.\n3. Not handling notification taps — user taps and nothing happens.\n4. Not setting up notification channels — Android may block them.",
            interviewPoints: "Q: How do push notifications work? A: App gets a device token from FCM/APNs, sends it to the server. Server uses the token to send notifications through FCM/APNs to the device.\nQ: Foreground vs background handling? A: Foreground: app receives it programmatically (show in-app banner). Background: OS shows system notification; handle tap to navigate.",
            summary: "- FCM/APNs deliver notifications to devices\n- Device token uniquely identifies the device\n- Server sends notifications via FCM API\n- Handle foreground (in-app) and background (tap) separately\n- Request permission at the right time\n- Notification channels for user control",
            notes: "OneSignal and Expo Notifications provide simpler APIs on top of FCM/APNs.",
            resources: "[Firebase Cloud Messaging](https://firebase.google.com/docs/cloud-messaging)"
          },
          mcqs: [
            { question: "What is a device token in push notifications?", optionA: "A password", optionB: "A unique identifier for a specific device, used by FCM/APNs to deliver notifications", optionC: "An API key", optionD: "A JWT token", correctAnswer: "B", explanation: "Each device gets a unique token from FCM/APNs. Your server uses this token to target notifications to specific devices.", difficulty: "EASY" },
            { question: "How should you handle foreground notifications?", optionA: "Ignore them — they show automatically", optionB: "Show an in-app banner or update the UI — the system doesn't show a notification when the app is in foreground", optionC: "Restart the app", optionD: "Log them to a file", correctAnswer: "B", explanation: "When the app is in foreground, the OS doesn't show a system notification. You must handle it programmatically — show a banner, play a sound, update a badge.", difficulty: "MEDIUM" },
            { question: "When should you request push notification permission?", optionA: "On first app launch", optionB: "In context — when the user takes an action that would benefit from notifications (e.g., after sending a message)", optionC: "Never — permissions are automatic", optionD: "In app settings only", correctAnswer: "B", explanation: "Contextual permission requests have much higher acceptance rates. Users understand why notifications are useful when asked in context.", difficulty: "MEDIUM" }
          ],
          practice: null, assignment: null
        },
        {
          name: "Mobile Performance",
          slug: "mobile-performance",
          reqPractice: false, reqAssignment: false,
          lesson: {
            title: "Mobile Performance Optimization",
            introduction: "Mobile devices have limited CPU, memory, and battery. Performance means maintaining 60fps (16ms per frame), minimizing memory usage, and avoiding unnecessary re-renders. Users abandon apps that freeze, lag, or drain battery.",
            simpleExplanation: "60fps means the screen updates 60 times per second. Each frame has 16 milliseconds. If your code takes longer than 16ms, the frame is dropped and the user sees a stutter (jank). It's like a movie projector — drop frames and the movie stutters.",
            whyItIsUsed: "Users notice lag instantly. A laggy scroll, slow tap response, or stuttering animation makes the app feel broken. Performance optimization is the difference between a 4.5-star and 2-star app rating.",
            realWorldAnalogy: "Like a conveyor belt in a factory. If workers (operations) can't finish their task before the next item arrives (16ms), items pile up (dropped frames) and the belt stutters.",
            syntax: "// React Native optimizations\n<FlatList\n  data={data}\n  renderItem={renderItem}\n  getItemLayout={(data, index) => ({ length: 60, offset: 60 * index, index })}\n  maxToRenderPerBatch={10}\n  windowSize={5}\n/>\n\n// Memoize expensive renders\nconst MemoizedItem = React.memo(ItemComponent);",
            explanation: "60fps rendering:\n- Each frame: 16ms budget\n- JS thread computes updates\n- Main/UI thread renders\n- Bridge (React Native) or render tree (Flutter) connects them\n\nCommon performance issues:\n1. Too many re-renders: Component re-renders when parent changes. Fix: React.memo, useCallback.\n2. Heavy JS on main thread: Complex calculations block rendering. Fix: InteractionManager, web workers.\n3. Large images: Unoptimized images consume memory. Fix: resize, cache, use progressive loading.\n4. Memory leaks: Subscriptions, timers not cleaned up. Fix: cleanup in useEffect return.\n5. Oversized FlatList: Too many items rendered. Fix: getItemLayout, maxToRenderPerBatch, windowSize.\n\nProfiling tools:\n- React Native: Flipper, React DevTools Profiler\n- Android: Android Profiler (CPU, memory, network)\n- iOS: Instruments (Time Profiler, Allocations)\n- Chrome DevTools for JS performance",
            examples: "Before: FlatList renders 100 items on scroll → jank at 15fps.\nAfter: FlatList with getItemLayout, React.memo items, windowSize=5 → smooth 60fps.",
            codeExamples: "// Optimized FlatList item\nconst RenderItem = React.memo(({ item }) => (\n  <View style={{ height: 60, padding: 10 }}>\n    <Text>{item.title}</Text>\n  </View>\n));\n\n// Optimized FlatList\n<FlatList\n  data={items}\n  renderItem={({ item }) => <RenderItem item={item} />}\n  keyExtractor={item => item.id}\n  getItemLayout={(_, i) => ({ length: 60, offset: 60 * i, index: i })}\n  removeClippedSubviews={true}\n  maxToRenderPerBatch={10}\n  windowSize={5}\n/>",
            output: "Smooth 60fps scrolling through 10,000 items with minimal memory usage.",
            stepByStep: "1. Profile before optimizing — find the actual bottleneck.\n2. Memoize components and callbacks (React.memo, useCallback).\n3. Optimize FlatList with getItemLayout and windowSize.\n4. Resize images to display size (don't load 4K for a 100px thumbnail).\n5. Clean up subscriptions and timers in useEffect cleanup.\n6. Move heavy computation off the main thread.",
            keyConcepts: "- 60fps = 16ms per frame budget\n- React.memo: skip re-renders for unchanged props\n- FlatList optimization: getItemLayout, windowSize\n- Image optimization: resize, cache, progressive load\n- Memory leak prevention: cleanup effects\n- Profile before optimizing",
            memoryTrick: "Performance rule: Measure → Optimize → Measure. MOM — don't guess, measure.",
            commonMistakes: "1. Optimizing without profiling — you might fix the wrong thing.\n2. Inline functions in render: onPress={() => fn()} creates new function every render.\n3. Not cleaning up timers/listeners — memory grows until app crashes.\n4. Loading full-size images for thumbnails — wastes memory and bandwidth.",
            interviewPoints: "Q: How do you achieve 60fps in mobile? A: Keep frame processing under 16ms. Memoize components, optimize lists, move heavy work off main thread.\nQ: How do you find performance bottlenecks? A: Use profiling tools — React DevTools Profiler, Flipper, Android Profiler, iOS Instruments.",
            summary: "- 60fps = 16ms per frame budget\n- React.memo, useCallback to prevent re-renders\n- FlatList: getItemLayout, windowSize, removeClippedSubviews\n- Resize images to display dimensions\n- Clean up effects to prevent memory leaks\n- Always profile before optimizing",
            notes: "Hermes engine (React Native) improves startup time and reduces memory usage on Android.",
            resources: "[React Native Performance](https://reactnative.dev/docs/performance)"
          },
          mcqs: [
            { question: "What does 60fps mean for mobile rendering?", optionA: "60 files per second", optionB: "60 frames per second — each frame must complete in 16ms or the UI stutters", optionC: "60 functions per second", optionD: "60 fetch calls per second", correctAnswer: "B", explanation: "60fps = smooth animation. 1000ms / 60 = 16.67ms per frame. If work takes longer than 16ms, the frame is dropped and users see jank/stutter.", difficulty: "EASY" },
            { question: "Why does FlatList's getItemLayout improve performance?", optionA: "It makes items prettier", optionB: "It tells FlatList the exact height of each item, avoiding expensive measurement calculations", optionC: "It adds animations", optionD: "It sorts the items", correctAnswer: "B", explanation: "Without getItemLayout, FlatList must measure each item's height (expensive). With it, FlatList knows heights upfront and can jump to any position instantly.", difficulty: "MEDIUM" },
            { question: "What is a memory leak in mobile apps?", optionA: "Data theft", optionB: "When subscriptions, timers, or listeners keep running after a component unmounts, preventing garbage collection", optionC: "Low storage", optionD: "Slow network", correctAnswer: "B", explanation: "Uncleaned subscriptions hold references to unmounted components. Memory grows with each navigation until the app crashes.", difficulty: "MEDIUM" }
          ],
          practice: null, assignment: null
        },
        {
          name: "App Store Publishing",
          slug: "app-store-publishing",
          reqPractice: false, reqAssignment: false,
          lesson: {
            title: "Publishing to App Stores",
            introduction: "Publishing to the Apple App Store and Google Play Store involves signing your app with certificates, creating store listings with screenshots and descriptions, following platform review guidelines, and managing versions. Apple reviews every app update (1-3 days), while Google Play reviews are often within hours.",
            simpleExplanation: "Publishing an app is like releasing a product to stores. You need packaging (app signing), product photos (screenshots), a description (store listing), a barcode (version number), and it must pass inspection (review guidelines).",
            whyItIsUsed: "The stores are the only distribution channel for most mobile apps (99%+ of users). A well-optimized store listing increases discoverability and downloads. Following review guidelines prevents rejection and delays.",
            realWorldAnalogy: "Like submitting a product to Amazon: You need professional photos, a compelling description, proper categorization, and the product must pass safety standards. Rejection means fixing issues and resubmitting.",
            syntax: "// Semantic versioning\n// MAJOR.MINOR.PATCH\n// 1.0.0 → Initial release\n// 1.1.0 → New feature added\n// 1.1.1 → Bug fix\n// 2.0.0 → Breaking change\n\n// Android: build.gradle\ndefaultConfig {\n  versionCode 5       // integer, must increase\n  versionName '1.2.0' // display version\n}",
            explanation: "App Signing:\n- iOS: Certificates + Provisioning Profiles via Apple Developer ($99/year)\n- Android: Keystore file with signing key. Google Play App Signing recommended.\n- Never lose your signing key — you can't update a published app without it.\n\nStore Listing:\n- App name (30 chars iOS, 50 chars Android)\n- Short description (80 chars), Full description (4000 chars)\n- Screenshots: iPhone 6.7\", 5.5\" + iPad (iOS). Phone + Tablet (Android).\n- App icon: 1024×1024 (iOS), 512×512 (Android)\n- Category and keywords for discoverability\n- Privacy policy URL (required)\n\nReview Guidelines:\n- Apple: Strict. No undisclosed features, no placeholder content, must work offline if claiming to, in-app purchases use Apple's system (30% cut).\n- Google: Less strict but reviews for policy violations. Content rating required.\n- Common rejections: crashes on review, missing privacy policy, misleading description.\n\nVersioning:\n- versionName: What users see (1.2.0) — semantic versioning\n- versionCode/buildNumber: Integer that must increase with each release\n- iOS: CFBundleShortVersionString + CFBundleVersion",
            examples: "First release: 1.0.0 with 5 screenshots per device size, compelling description, proper category.\nUpdate: bump version to 1.1.0, write release notes ('What's New'), submit for review.",
            codeExamples: "// iOS Info.plist\n// CFBundleShortVersionString: 1.2.0\n// CFBundleVersion: 5\n\n// Android build.gradle\nandroid {\n  defaultConfig {\n    applicationId 'com.example.myapp'\n    versionCode 5\n    versionName '1.2.0'\n    minSdkVersion 21\n    targetSdkVersion 34\n  }\n}",
            output: "App appears in store with version 1.2.0, screenshots, description, and rating.",
            stepByStep: "1. Create developer accounts (Apple $99/yr, Google $25 one-time).\n2. Generate signing certificates/keystores.\n3. Build release version of the app.\n4. Create store listing: name, description, screenshots, icon.\n5. Upload the build.\n6. Submit for review.\n7. After approval, release to users.\n8. Monitor crashes and reviews post-launch.",
            keyConcepts: "- App signing: certificates for code authenticity\n- Store listing: screenshots, description, icon\n- Review guidelines: Apple strict, Google moderate\n- Semantic versioning: MAJOR.MINOR.PATCH\n- versionCode must increase with each release\n- Privacy policy is required",
            memoryTrick: "Publishing checklist: SSCRVP — Sign, Screenshots, Category, Review, Version, Privacy policy.",
            commonMistakes: "1. Losing the signing key — can never update the app.\n2. Using debug/development build for submission — must be release build.\n3. Missing privacy policy — automatic rejection.\n4. Screenshots from wrong device size — Apple rejects.\n5. Not incrementing versionCode — upload rejected.",
            interviewPoints: "Q: What is app signing? A: Cryptographic certificates that prove the app comes from you. Required for both stores. Lost key = can't update.\nQ: What is semantic versioning? A: MAJOR (breaking changes), MINOR (new features), PATCH (bug fixes). 1.2.3 = major 1, minor 2, patch 3.",
            summary: "- Sign apps with certificates/keystores\n- Create compelling store listings\n- Follow review guidelines to avoid rejection\n- Semantic versioning: MAJOR.MINOR.PATCH\n- Never lose your signing key\n- Privacy policy is required for both stores",
            notes: "Use Fastlane to automate building, signing, and uploading to both stores.",
            resources: "[Apple App Store Guidelines](https://developer.apple.com/app-store/review/guidelines/)\n[Google Play Guidelines](https://support.google.com/googleplay/android-developer/answer/9899234)"
          },
          mcqs: [
            { question: "What happens if you lose your app signing key?", optionA: "Nothing — you can generate a new one", optionB: "You can never update the published app — must publish as a completely new app", optionC: "Apple/Google will give you a replacement", optionD: "The app is automatically removed", correctAnswer: "B", explanation: "The signing key proves you're the same developer. A new key means a different app identity — you'd have to publish a brand new app, losing all ratings and users.", difficulty: "MEDIUM" },
            { question: "What does semantic version 2.1.3 indicate?", optionA: "Version 2, build 1, patch 3", optionB: "Major version 2 (breaking changes), minor version 1 (new features), patch 3 (bug fixes)", optionC: "2 features, 1 bug fix, 3 updates", optionD: "2nd year, 1st month, 3rd day", correctAnswer: "B", explanation: "Semantic versioning: MAJOR = breaking changes, MINOR = backward-compatible features, PATCH = backward-compatible fixes.", difficulty: "EASY" },
            { question: "What is commonly required for app store submission that developers forget?", optionA: "A blog", optionB: "A privacy policy URL", optionC: "A social media account", optionD: "A website redesign", correctAnswer: "B", explanation: "Both Apple and Google require a privacy policy URL. Missing it causes rejection.", difficulty: "EASY" }
          ],
          practice: null, assignment: null
        }
      ]
    }
  ],
  project: {
    title: "Mobile Task Manager App",
    problemStatement: "Build a cross-platform mobile task management app with MVVM architecture, API integration, offline support, push notifications, and polished UI.",
    objectives: "Apply mobile skills: architecture, components, navigation, state management, API integration, local storage, and publishing preparation.",
    requirements: "MVVM architecture, tab + stack navigation, task CRUD via API, offline mode with local cache, push notifications for due tasks, smooth 60fps scrolling.",
    technologies: "React Native (or Flutter), React Navigation, AsyncStorage/SQLite, FCM, React Query",
    tasks: "1. Set up project with MVVM architecture.\n2. Build tab navigation (Tasks, Calendar, Settings).\n3. Create task list with FlatList optimization.\n4. Integrate REST API with loading/error states.\n5. Add local storage for offline support.\n6. Implement push notifications for reminders.\n7. Optimize performance (React.memo, image caching).\n8. Prepare store listing.",
    expectedOutput: "A polished task manager app with offline support, notifications, and smooth performance.",
    submissionRequirements: "GitHub repo with README, screenshots, and APK/TestFlight build."
  },
  assessment: {
    title: "Mobile App Development Assessment",
    description: "Test your mobile development knowledge across architecture, UI, networking, and deployment.",
    passingPercentage: 70,
    questions: [
      { question: "What is the main advantage of MVVM?", optionA: "Faster compilation", optionB: "ViewModel is testable without UI, and data binding auto-updates the View", optionC: "Fewer files", optionD: "Better animations", correctAnswer: "B", explanation: "MVVM separates UI from logic. ViewModel has no UI dependencies — testable with plain unit tests." },
      { question: "FlatList vs ScrollView for long lists?", optionA: "ScrollView is better", optionB: "FlatList virtualizes — only renders visible items for 60fps performance", optionC: "They are the same", optionD: "Neither supports scrolling", correctAnswer: "B", explanation: "FlatList renders only visible items. ScrollView renders everything — bad for large lists." },
      { question: "What three states should API calls handle?", optionA: "Start, middle, end", optionB: "Loading, success, error", optionC: "Request, response, callback", optionD: "Fetch, parse, render", correctAnswer: "B", explanation: "Every API call transitions: loading (spinner) → success (data) or error (retry button)." },
      { question: "Where should auth tokens be stored?", optionA: "AsyncStorage", optionB: "Secure storage (Keychain/Keystore)", optionC: "Global variable", optionD: "URL parameters", correctAnswer: "B", explanation: "Secure storage encrypts at the OS level. AsyncStorage is plaintext." },
      { question: "What does 60fps require per frame?", optionA: "60ms", optionB: "16ms", optionC: "1ms", optionD: "100ms", correctAnswer: "B", explanation: "1000ms / 60fps = 16.67ms per frame. All work must complete within this budget." }
    ]
  }
}
];
