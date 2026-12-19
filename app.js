const topics = [
  {
    name: 'Arrays', group: 'FOUNDATIONS', icon: '▤', time: '10 min', level: 'Beginner',
    intro: 'Array ek aisi list hai jahan items ek order mein store hote hain. Index 0 se start hota hai, isliye arr[2] teesra item deta hai. Array ko samajhna zaroori hai kyunki bahut saare interview problems isi par build hote hain.',
    analogy: 'Socho cinema hall ki ek row: har seat ka number (index) hai aur us seat par ek person (value) baitha hai. Seat number pata ho toh person tak seedha pahunch sakte ho.',
    uses: ['Index se kisi item ko turant access karna: O(1).', 'Lists, grids, schedules aur ordered data ko represent karna.', 'Two pointers, sliding window aur prefix sum jaise patterns ki base structure.'],
    steps: ['Pehle input ka size aur values samjho; khaali ya single-item array bhi socho.', 'Dekho problem mein order, duplicates, ya subarray ka zikr hai kya.', 'Index boundaries carefully rakho: valid indices 0 se n - 1 tak hote hain.', 'Array ko ek baar scan karke answer update karne ki koshish karo.'],
    code: 'nums = [4, 1, 7, 3]\nlargest = nums[0]\n\nfor value in nums:\n    if value > largest:\n        largest = value\n\nprint(largest)  # 7',
    note: 'Yeh loop har value ko ek baar dekhta hai, isliye time O(n) aur extra space O(1) hai.',
    timeComplexity: 'O(n)', spaceComplexity: 'O(1)', hint: 'Loop shuru karne se pehle answer ko pehle valid element se initialize karo; arbitrary 0 negative arrays mein galat ho sakta hai.',
    problems: [['Two Sum', 'Easy'], ['Best Time to Buy and Sell Stock', 'Easy'], ['Product of Array Except Self', 'Medium']]
  },
  {
    name: 'Hashing', group: 'FOUNDATIONS', icon: '#', time: '12 min', level: 'Beginner',
    intro: 'Hash map (Python mein dict) key ko value se jodta hai. Hash set bas unique values rakhta hai. Dono lookup, insert aur delete ko average case mein O(1) bana dete hain—baar-baar poori list dhoondhne ki zaroorat nahi.',
    analogy: 'Library ka catalogue socho: book title se uski shelf turant milti hai. Har baar har shelf scan nahi karni padti.',
    uses: ['Frequency/count nikalna, jaise har character kitni baar aaya.', 'Pehle dekhi hui value ya duplicate ko jaldi check karna.', 'Do values ko complement ke through dhoondhna, jaise Two Sum.'],
    steps: ['Poocho: kya kisi value ka count ya pehle dekha hona yaad rakhna hai?', 'Har item ke liye map/set check karo, phir zaroorat par update karo.', 'Agar order chahiye, yaad rahe dict ke alawa index bhi store kar sakte ho.', 'Space cost O(n) aur average lookup O(1) ko consider karo.'],
    code: 'nums = [2, 3, 2, 5, 3, 2]\ncount = {}\n\nfor value in nums:\n    count[value] = count.get(value, 0) + 1\n\nprint(count)  # {2: 3, 3: 2, 5: 1}',
    note: 'Ek hi pass mein frequency map ban jaata hai: O(n) time aur O(n) space.',
    timeComplexity: 'O(1) average lookup', spaceComplexity: 'O(n)', hint: 'Map mein value store karne se pehle check karo: current element ko answer ke roop mein use kar sakte ho kya?',
    problems: [['Contains Duplicate', 'Easy'], ['Two Sum', 'Easy'], ['Group Anagrams', 'Medium']]
  },
  {
    name: 'Strings', group: 'FOUNDATIONS', icon: 'Aa', time: '10 min', level: 'Beginner',
    intro: 'String characters ka ordered sequence hai. Text problems aksar character compare, count, reverse, ya substring dhoondhne ke baare mein hote hain. Python strings immutable hain—badalne ke liye nayi string/list banana padta hai.',
    analogy: 'String ko beads ki mala samjho: har bead ek character hai aur position uska index. Palindrome mein mala ko ulta karne par bhi wahi pattern dikhta hai.',
    uses: ['Names, messages, passwords ya DNA sequences ko process karna.', 'Palindrome, anagram, substring aur pattern matching problems.', 'Character count ya left/right pointers ke saath text scan karna.'],
    steps: ['Case, spaces aur punctuation ke rules question se clarify karo.', 'Character comparisons ke liye do ends se scan karna useful hai.', 'Bahut saari concatenation ho toh list mein collect karke join karo.', 'Empty string, ek character, aur repeated characters test karo.'],
    code: 'text = "level"\nleft, right = 0, len(text) - 1\npalindrome = True\n\nwhile left < right:\n    if text[left] != text[right]:\n        palindrome = False\n        break\n    left += 1\n    right -= 1\n\nprint(palindrome)  # True',
    note: 'Do pointers har character pair ko ek baar compare karte hain: O(n) time, O(1) extra space.',
    timeComplexity: 'O(n)', spaceComplexity: 'O(1) extra', hint: 'String ko normalize (lowercase/remove spaces) karna hai ya nahi, problem ke exact rules se decide karo.',
    problems: [['Valid Palindrome', 'Easy'], ['Longest Common Prefix', 'Easy'], ['Longest Substring Without Repeating Characters', 'Medium']]
  },
  {
    name: 'Bit Manipulation', group: 'FOUNDATIONS', icon: '01', time: '12 min', level: 'Intermediate',
    intro: 'Computer integers ko binary bits (0 aur 1) mein store karta hai. AND (&), OR (|), XOR (^) aur shifts se hum bits ko directly inspect ya change kar sakte hain. XOR mein same bits cancel hote hain: a ^ a = 0.',
    analogy: 'Har light switch ko ek bit samjho: off = 0, on = 1. AND dono switches on hone par on hota hai; XOR tab on hota hai jab dono alag hon.',
    uses: ['Odd-one-out item find karna jab baaki values pairs mein hon.', 'Compact flags, permissions, ya subset masks represent karna.', 'Power-of-two checks aur low-level performance-sensitive logic.'],
    steps: ['Pehchaano ki input mein pairing, parity, ya power-of-two ka clue hai.', 'Relevant operator chuno: &, |, ^, ~, <<, >>.', 'Ek chhote binary example ko haath se calculate karke verify karo.', 'Negative numbers aur language integer behaviour ko dhyan mein rakho.'],
    code: 'nums = [4, 1, 2, 1, 2]\nanswer = 0\n\nfor value in nums:\n    answer ^= value\n\nprint(answer)  # 4',
    note: 'Duplicate pairs XOR se cancel ho jaate hain. Har number ek baar process hota hai.',
    timeComplexity: 'O(n)', spaceComplexity: 'O(1)', hint: 'XOR ka order matter nahi karta: a ^ b ^ a = b. Pehle ek tiny example par property check karo.',
    problems: [['Single Number', 'Easy'], ['Number of 1 Bits', 'Easy'], ['Counting Bits', 'Easy']]
  },
  {
    name: 'Sorting', group: 'FOUNDATIONS', icon: '↕', time: '12 min', level: 'Beginner',
    intro: 'Sorting values ko chosen order (usually ascending) mein arrange karti hai. Sorted data par duplicates, nearest values aur ranges samajhna aasaan hota hai. Python ka sorted() nayi list deta hai; list.sort() original ko badalta hai.',
    analogy: 'Cards ko number ke hisaab se chhote se bade arrange karna—jab sab ordered hon, beech ka card ya duplicate spot karna easy ho jaata hai.',
    uses: ['Binary search aur two-pointer solutions ko possible/aasaan banana.', 'Intervals ko start time se order karke merge karna.', 'Top/bottom values, ranking, ya nearby items compare karna.'],
    steps: ['Pehle decide karo ki input order ko preserve karna zaroori hai ya nahi.', 'Sort key choose karo: number, interval start, ya custom field.', 'Sorting ke baad adjacent values compare karke pattern dekho.', 'Sorting ka O(n log n) time aur copied list ka space cost yaad rakho.'],
    code: 'intervals = [[5, 7], [1, 3], [2, 4]]\nordered = sorted(intervals, key=lambda x: x[0])\n\nprint(ordered)\n# [[1, 3], [2, 4], [5, 7]]',
    note: 'Comparison sorting generally O(n log n) leti hai. key function batata hai kis field se order karna hai.',
    timeComplexity: 'O(n log n)', spaceComplexity: 'O(n) for sorted()', hint: 'Intervals wale problems mein aksar start position se sort karke ek left-to-right pass kaafi hota hai.',
    problems: [['Merge Sorted Array', 'Easy'], ['Sort Colors', 'Medium'], ['Merge Intervals', 'Medium']]
  },
  {
    name: 'Two Pointers', group: 'ARRAY PATTERNS', icon: '⇄', time: '12 min', level: 'Beginner',
    intro: 'Do indices/pointers ko alag positions se chala kar list ya string ek pass mein process karo. Sorted array mein left chhota aur right bada hota hai; unhe smartly move karke bahut saare pairs bina nested loops ke milte hain.',
    analogy: 'Do dost line ke opposite ends se milne chal rahe hain. Har turn par ek dost aage badhta hai, aur dono ko pata rehta hai ab kaunsi range check ho chuki hai.',
    uses: ['Sorted array mein target sum wale pairs dhoondhna.', 'String/array ko in-place reverse ya palindrome check karna.', 'Duplicate values skip karna ya sequence ko compact karna.'],
    steps: ['Input sorted hai ya sort karna allowed hai, yeh dekho.', 'Left/right pointers ya slow/fast pointers initialize karo.', 'Current pair ko condition se compare karke ek pointer move karo.', 'Pointers cross/milne par loop rok kar boundaries verify karo.'],
    code: 'nums = [1, 2, 4, 6, 8]\ntarget = 10\nleft, right = 0, len(nums) - 1\n\nwhile left < right:\n    total = nums[left] + nums[right]\n    if total == target:\n        print(nums[left], nums[right])  # 2 8\n        break\n    if total < target:\n        left += 1\n    else:\n        right -= 1',
    note: 'Sorted order ki wajah se har move ek poori range eliminate karta hai: O(n) time.',
    timeComplexity: 'O(n)', spaceComplexity: 'O(1)', hint: 'Sum chhota ho toh chhoti value badhao; sum bada ho toh badi value ghatao—sirf sorted input par.',
    problems: [['Valid Palindrome', 'Easy'], ['Two Sum II - Input Array Is Sorted', 'Medium'], ['3Sum', 'Medium']]
  },
  {
    name: 'Sliding Window', group: 'ARRAY PATTERNS', icon: '▣', time: '15 min', level: 'Intermediate',
    intro: 'Contiguous subarray/substring par kaam karte waqt ek window ko expand ya shrink karo. Har nayi window ke liye values dobara add karne ke bajay pichhli window se sirf naya/nikla item update hota hai.',
    analogy: 'Train ki khidki se guzarta hua manzar dekho: khidki ek jagah fixed nahi, aage slide karti hai; har frame ko shuru se nahi dekhte.',
    uses: ['Size k ke subarray ka maximum sum ya average.', 'Condition satisfy karne wali shortest/longest substring.', 'Contiguous data mein running count/sum ko maintain karna.'],
    steps: ['Confirm karo ki answer contiguous segment ke baare mein hai.', 'Fixed-size window ho toh expand karo, phir leftmost item hatao.', 'Variable window ho toh right expand karo aur invalid hone par left shrink.', 'Negative values hon toh sum-based assumptions ko dobara check karo.'],
    code: 'nums = [2, 1, 5, 1, 3, 2]\nk = 3\nwindow_sum = sum(nums[:k])\nbest = window_sum\n\nfor right in range(k, len(nums)):\n    window_sum += nums[right] - nums[right - k]\n    best = max(best, window_sum)\n\nprint(best)  # 9',
    note: 'Fixed-size window har element ko constant times handle karti hai: O(n), brute force O(n × k) hota.',
    timeComplexity: 'O(n)', spaceComplexity: 'O(1)', hint: 'Variable window mein pehle right badhao, phir jab tak condition fail ho left badhate jao.',
    problems: [['Maximum Average Subarray I', 'Easy'], ['Longest Substring Without Repeating Characters', 'Medium'], ['Minimum Window Substring', 'Hard']]
  },
  {
    name: 'Prefix Sum', group: 'ARRAY PATTERNS', icon: '∑', time: '12 min', level: 'Intermediate',
    intro: 'Prefix sum index tak ke numbers ka cumulative total store karta hai. Prefix ke do totals subtract karke kisi bhi range ka sum O(1) mein mil jaata hai: range(l, r) = prefix[r+1] - prefix[l].',
    analogy: 'Mahine ke aakhir tak ka total kharcha likha hai. Do mahino ke cumulative totals ka difference nikaal kar beech ke mahino ka kharcha mil jaata hai.',
    uses: ['Ek array mein bahut saare range-sum queries ka jawab.', 'Subarray sum target ke barabar hai ya nahi.', '2D matrix mein rectangle ka total jaldi nikalna.'],
    steps: ['Prefix array ko length n + 1 banao aur prefix[0] = 0 rakho.', 'Har agle index par pichhla total + current value store karo.', 'Range query mein right prefix se left prefix subtract karo.', 'Subarray target counting mein prefix frequency hashmap ke saath use karo.'],
    code: 'nums = [3, 1, 4, 2]\nprefix = [0]\n\nfor value in nums:\n    prefix.append(prefix[-1] + value)\n\nleft, right = 1, 3  # inclusive\nprint(prefix[right + 1] - prefix[left])  # 7',
    note: 'Prefix banane mein O(n), uske baad har range sum O(1) mein.',
    timeComplexity: 'Build O(n), query O(1)', spaceComplexity: 'O(n)', hint: 'Length n+1 ka prefix array off-by-one confusion kam karta hai; prefix[i] first i values ka sum hai.',
    problems: [['Range Sum Query - Immutable', 'Easy'], ['Find Pivot Index', 'Easy'], ['Subarray Sum Equals K', 'Medium']]
  },
  {
    name: 'Binary Search', group: 'SEARCH & STRUCTURES', icon: '⌕', time: '15 min', level: 'Intermediate',
    intro: 'Sorted search space ke beech ka item check karo. Condition se aadha hissa hata do, phir bache hue aadhe par repeat karo. Isliye million items mein bhi lagbhag 20 checks kaafi hote hain.',
    analogy: 'Dictionary mein word dhoondhte waqt beech se kholo: word pehle aata hai toh left, baad mein aata hai toh right.',
    uses: ['Sorted array mein value ya insertion position dhoondhna.', 'Monotonic answer space mein minimum feasible value find karna.', 'Har step mein candidate range ko aadha karna.'],
    steps: ['Check karo search space sorted hai ya condition monotonic hai.', 'left aur right ki inclusive/exclusive definition pehle fix karo.', 'mid = left + (right-left)//2 se middle nikalo.', 'Har iteration mein range chhoti honi chahiye; empty/single-item case test karo.'],
    code: 'nums = [1, 3, 5, 7, 9]\ntarget = 7\nleft, right = 0, len(nums) - 1\n\nwhile left <= right:\n    mid = (left + right) // 2\n    if nums[mid] == target:\n        print(mid)  # 3\n        break\n    if nums[mid] < target:\n        left = mid + 1\n    else:\n        right = mid - 1',
    note: 'Har iteration candidates aadhe kar deti hai: O(log n) time, O(1) extra space.',
    timeComplexity: 'O(log n)', spaceComplexity: 'O(1)', hint: 'Loop condition aur mid ke baad left/right update ko ek hi boundary convention ke hisaab se likho.',
    problems: [['Binary Search', 'Easy'], ['Search in Rotated Sorted Array', 'Medium'], ['Koko Eating Bananas', 'Medium']]
  },
  {
    name: 'Stacks', group: 'SEARCH & STRUCTURES', icon: '▤', time: '12 min', level: 'Beginner',
    intro: 'Stack LIFO order follow karta hai: jo last mein aaya, woh pehle bahar. push se upar add aur pop se upar wala item remove hota hai. Python list ka append/pop end par stack ke liye sahi hai.',
    analogy: 'Plates ka dher: nayi plate upar rakhte hain aur nikalte waqt sabse pehle upar wali plate lete hain.',
    uses: ['Brackets balanced hain ya nahi, yeh check karna.', 'Undo/history, function calls aur expression evaluation.', 'Next greater/smaller element ke monotonic-stack solutions.'],
    steps: ['Socho kya latest unprocessed item se pehle wale item ka relation hai.', 'Opening bracket ya candidate ko stack mein push karo.', 'Matching/irrelevant item aaye toh top ko pop karke compare karo.', 'End par stack khaali hona chahiye ya uska content answer hota hai.'],
    code: 'text = "([])"\npairs = {")": "(", "]": "[", "}": "{"}\nstack = []\nvalid = True\n\nfor char in text:\n    if char in "([{":\n        stack.append(char)\n    elif not stack or stack.pop() != pairs[char]:\n        valid = False\n        break\n\nprint(valid and not stack)  # True',
    note: 'Har bracket ek baar push/pop hota hai: O(n) time aur O(n) worst-case space.',
    timeComplexity: 'O(n)', spaceComplexity: 'O(n)', hint: 'Closing bracket par stack khaali ho sakta hai; pop karne se pehle emptiness check zaroor karo.',
    problems: [['Valid Parentheses', 'Easy'], ['Min Stack', 'Medium'], ['Daily Temperatures', 'Medium']]
  },
  {
    name: 'Queues', group: 'SEARCH & STRUCTURES', icon: '⇥', time: '10 min', level: 'Beginner',
    intro: 'Queue FIFO rule follow karti hai: jo pehle aaya, woh pehle bahar. Python mein collections.deque use karo; list ke front se pop(0) karna O(n) hota hai.',
    analogy: 'Ticket counter ki line: jo customer pehle line mein khada hai, uski service pehle hoti hai.',
    uses: ['BFS mein nodes ko level-by-level process karna.', 'Task scheduling, print queue aur event handling.', 'Producer-consumer pipelines mein ordered work rakhna.'],
    steps: ['Starting item ko queue mein dalo.', 'Jab tak queue khaali nahi, front item popleft karo.', 'Uske unvisited neighbours ko queue ke end par add karo.', 'Visited mark enqueue karte waqt karo, warna duplicates queue mein aa sakte hain.'],
    code: 'from collections import deque\n\nqueue = deque(["A"])\nwhile queue:\n    current = queue.popleft()\n    print(current)\n    if current == "A":\n        queue.append("B")\n        queue.append("C")',
    note: 'deque mein append aur popleft dono O(1) hain. FIFO order BFS ke level order ko preserve karta hai.',
    timeComplexity: 'O(1) enqueue/dequeue', spaceComplexity: 'O(n)', hint: 'BFS mein node ko visited tab mark karo jab queue mein daalo—tabhi woh dobara add nahi hoga.',
    problems: [['Implement Queue using Stacks', 'Easy'], ['Number of Recent Calls', 'Easy'], ['Rotting Oranges', 'Medium']]
  },
  {
    name: 'Linked List', group: 'SEARCH & STRUCTURES', icon: '↗', time: '14 min', level: 'Intermediate',
    intro: 'Linked list nodes ki chain hai. Har node mein value aur next node ka reference hota hai. Array ki tarah index lookup instant nahi—kisi position tak pahunchne ke liye head se chalna padta hai.',
    analogy: 'Treasure hunt ke clues: har clue (node) agle clue ka address deta hai. Seedha 5th clue par jump nahi kar sakte.',
    uses: ['Pointers/reference handling aur in-place list rewiring practice.', 'Frequent insert/delete when node reference already known.', 'LRU cache mein hash map ke saath doubly linked list.'],
    steps: ['head ko pehla node aur None ko chain ka end samjho.', 'Traversal mein current = current.next karte jao.', 'Pointer badalne se pehle purana next temporary variable mein save karo.', 'Empty list, one node, aur head update wale cases separately test karo.'],
    code: 'class Node:\n    def __init__(self, value, next_node=None):\n        self.value = value\n        self.next = next_node\n\nhead = Node(1, Node(2, Node(3)))\ncurrent = head\nwhile current:\n    print(current.value)\n    current = current.next',
    note: 'Poora list traverse karna O(n); ek known node ke baad insert karna O(1).',
    timeComplexity: 'Access O(n)', spaceComplexity: 'O(1) extra', hint: 'List reverse karte waqt order: next save karo, current.next ko previous karo, phir previous/current aage badhao.',
    problems: [['Reverse Linked List', 'Easy'], ['Linked List Cycle', 'Easy'], ['Merge Two Sorted Lists', 'Easy']]
  },
  {
    name: 'Recursion', group: 'RECURSION & TREES', icon: '↻', time: '12 min', level: 'Beginner',
    intro: 'Recursion tab hoti hai jab function apne aap ko smaller problem par call karta hai. Har recursive solution mein base case (kab rukna) aur progress (har call smaller hona) zaroori hai.',
    analogy: 'Do aaine ek doosre ki taraf rakhe hon: pattern repeat hota dikhta hai. Base case ek aaina hata kar repetition rok deta hai.',
    uses: ['Tree/linked list traversal naturally define karna.', 'Divide-and-conquer: problem ko chhote parts mein todna.', 'Backtracking mein choices explore karna.'],
    steps: ['Sabse chhota input socho—uska direct answer base case hai.', 'Bade problem ko same type ke smaller problem mein badlo.', 'Ensure karo har call base case ke kareeb jaati hai.', 'Call stack depth aur repeated work ko complexity mein include karo.'],
    code: 'def factorial(n):\n    if n <= 1:          # base case\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(5))  # 120',
    note: 'n calls bante hain, isliye O(n) time aur recursion call stack ke liye O(n) space.',
    timeComplexity: 'O(n)', spaceComplexity: 'O(n) call stack', hint: 'Base case ke bina recursion rukegi nahi. Har recursive argument ko chhota hota hua trace karo.',
    problems: [['Fibonacci Number', 'Easy'], ['Pow(x, n)', 'Medium'], ['Merge Two Sorted Lists', 'Easy']]
  },
  {
    name: 'Backtracking', group: 'RECURSION & TREES', icon: '⌁', time: '16 min', level: 'Intermediate',
    intro: 'Backtracking ek choice try karta hai, uske consequences explore karta hai, phir choice undo karke next option try karta hai. Yeh systematic trial-and-error hai, random guessing nahi.',
    analogy: 'Maze mein ek raasta try karo; dead end aaye toh last junction par wapas jao aur doosra raasta lo.',
    uses: ['All subsets, permutations, ya combinations generate karna.', 'Sudoku, N-Queens aur constraint-based puzzles solve karna.', 'Jab poore valid solutions list karne hon.'],
    steps: ['Ek partial solution ko represent karo (jaise current path).', 'Har possible valid choice ke liye state update karo.', 'Recursively aage badho, phir state ko exactly undo karo.', 'Invalid branch ko early prune karo; warna search tree bahut badi ho sakti hai.'],
    code: 'def subsets(nums):\n    result, path = [], []\n\n    def backtrack(start):\n        result.append(path.copy())\n        for i in range(start, len(nums)):\n            path.append(nums[i])\n            backtrack(i + 1)\n            path.pop()  # undo choice\n\n    backtrack(0)\n    return result',
    note: 'n items ke 2^n subsets hain, toh output generate karne mein O(n × 2^n) lag sakta hai.',
    timeComplexity: 'O(n × 2ⁿ) for subsets', spaceComplexity: 'O(n) recursion/path', hint: 'Result mein mutable path ka reference nahi, uski copy append karo: path.copy().',
    problems: [['Subsets', 'Medium'], ['Combination Sum', 'Medium'], ['N-Queens', 'Hard']]
  },
  {
    name: 'Binary Tree', group: 'RECURSION & TREES', icon: '⑂', time: '14 min', level: 'Intermediate',
    intro: 'Binary tree mein har node ke zyada se zyada do children: left aur right. Har node ka left subtree, right subtree, aur un dono par recursive rule sochna kai problems ko simple bana deta hai.',
    analogy: 'Family tree jaisa: ek parent ke left/right branch mein bachche, aur har bachcha apni chhoti family tree ka root.',
    uses: ['Hierarchical data: folders, menus, expression trees.', 'Preorder/inorder/postorder traversal se nodes process karna.', 'Height, path, level aur subtree properties calculate karna.'],
    steps: ['Root se start karo; empty tree (None) ka result define karo.', 'Choose traversal: preorder (node first), inorder, ya postorder (children first).', 'Har child par same function apply karo.', 'Level-by-level output chahiye toh recursion ki jagah queue-based BFS lo.'],
    code: 'from collections import deque\n\ndef level_order(root):\n    if not root:\n        return []\n    result, queue = [], deque([root])\n    while queue:\n        node = queue.popleft()\n        result.append(node.val)\n        if node.left: queue.append(node.left)\n        if node.right: queue.append(node.right)\n    return result',
    note: 'Har node ek baar process hota hai: O(n) time aur widest level ke liye O(n) queue space.',
    timeComplexity: 'O(n)', spaceComplexity: 'O(n)', hint: 'Subtree ke answers combine karne pad rahe hon toh postorder (children first) try karo.',
    problems: [['Maximum Depth of Binary Tree', 'Easy'], ['Invert Binary Tree', 'Easy'], ['Binary Tree Level Order Traversal', 'Medium']]
  },
  {
    name: 'Binary Search Tree (BST)', group: 'RECURSION & TREES', icon: '⌘', time: '13 min', level: 'Intermediate',
    intro: 'BST ek binary tree hai jahan har node ke left subtree mein chhoti aur right subtree mein badi values hoti hain. Is ordering se search mein har step par ek subtree discard hota hai—balanced ho toh O(log n).',
    analogy: 'Har sawaal par number ko ek pivot se compare karo: chhota ho toh left waali gali, bada ho toh right waali.',
    uses: ['Ordered values ko search, insert ya delete karna.', 'Sorted order mein items traverse karna (inorder traversal).', 'Successor, predecessor, minimum aur maximum dhoondhna.'],
    steps: ['Root se current node par value compare karo.', 'Chhota ho toh left, bada ho toh right jao.', 'Equal ho toh mil gaya; None ho toh value absent ya insertion point hai.', 'Worst case skewed tree O(n) hota hai—balanced hone ki guarantee check karo.'],
    code: 'def search(root, target):\n    current = root\n    while current:\n        if current.val == target:\n            return current\n        if target < current.val:\n            current = current.left\n        else:\n            current = current.right\n    return None',
    note: 'Har comparison ek branch choose karta hai: balanced BST O(log n), skewed BST O(n).',
    timeComplexity: 'O(log n) balanced', spaceComplexity: 'O(1) iterative', hint: 'BST validation mein sirf parent se compare mat karo; har node ko poori allowed min/max range ke andar hona chahiye.',
    problems: [['Search in a Binary Search Tree', 'Easy'], ['Validate Binary Search Tree', 'Medium'], ['Kth Smallest Element in a BST', 'Medium']]
  },
  {
    name: 'Heap', group: 'RECURSION & TREES', icon: '△', time: '12 min', level: 'Intermediate',
    intro: 'Heap ek complete binary tree hai jo min-heap mein sabse chhota item top par rakhta hai (max-heap mein sabse bada). Poora data sorted nahi hota, par next extreme item turant milta hai.',
    analogy: 'Urgent tickets ka board: sabse urgent ticket hamesha top par; ek ticket nikaalo, agla urgent ticket top par aa jaata hai.',
    uses: ['Stream se k largest/smallest items maintain karna.', 'Priority queue, task scheduling aur Dijkstra.', 'Repeatedly minimum/maximum nikalte waqt.'],
    steps: ['Decide karo min-heap chahiye ya max-heap.', 'Items heap mein push karo; priority item heappop se nikalo.', 'K-largest mein size k ka min-heap rakho.', 'Har push/pop O(log n), top dekhna O(1) hota hai.'],
    code: 'import heapq\n\nnums = [7, 2, 9, 4, 1]\nheap = []\nfor value in nums:\n    heapq.heappush(heap, value)\n\nsmallest = heapq.heappop(heap)\nprint(smallest)  # 1',
    note: 'Python heapq min-heap hai. Max-heap pattern ke liye negative values push kar sakte ho.',
    timeComplexity: 'Push/pop O(log n)', spaceComplexity: 'O(n)', hint: 'Sirf top k largest chahiye toh min-heap ko k size par limit karo; smallest of those k top par rahega.',
    problems: [['Kth Largest Element in an Array', 'Medium'], ['Top K Frequent Elements', 'Medium'], ['Find Median from Data Stream', 'Hard']]
  },
  {
    name: 'Tries', group: 'RECURSION & TREES', icon: 'T', time: '14 min', level: 'Intermediate',
    intro: 'Trie (prefix tree) words ko character-by-character shared paths mein store karta hai. Search aur prefix lookup word length L mein hota hai, dictionary size ke log par nahi.',
    analogy: 'Dictionary ko alphabet ke hisaab se folders mein baanto: "cat" aur "car" ka "ca" wala folder shared hai.',
    uses: ['Autocomplete aur prefix-based search.', 'Dictionary mein word exists karta hai ya nahi.', 'Word board par multiple words efficiently search karna.'],
    steps: ['Root se start karo; har character ek child edge hai.', 'Missing child ho toh naya node banao.', 'Complete word ke last node par end-of-word flag lagao.', 'Prefix match aur full word match alag checks hain.'],
    code: 'class TrieNode:\n    def __init__(self):\n        self.children = {}\n        self.is_word = False\n\nroot = TrieNode()\nword = "cat"\nnode = root\nfor char in word:\n    node = node.children.setdefault(char, TrieNode())\nnode.is_word = True',
    note: 'L characters ke word ko insert/search karna O(L); shared prefixes memory bachate hain.',
    timeComplexity: 'O(L) per word', spaceComplexity: 'O(total characters)', hint: 'Prefix "car" ke liye children tak pahunchna enough hai; exact word "car" ke liye is_word true bhi hona chahiye.',
    problems: [['Implement Trie (Prefix Tree)', 'Medium'], ['Design Add and Search Words Data Structure', 'Medium'], ['Word Search II', 'Hard']]
  },
  {
    name: 'Breadth First Search (BFS)', group: 'GRAPH ALGORITHMS', icon: '◎', time: '14 min', level: 'Intermediate',
    intro: 'BFS queue use karke start node ke sabse kareeb neighbours pehle explore karta hai. Unweighted graph mein yeh shortest path (minimum edges) dhoondhta hai.',
    analogy: 'Paani ki lehar source se bahar phailti hai: pehle distance 1 wale points, phir distance 2, phir distance 3.',
    uses: ['Unweighted graph/grid mein shortest path.', 'Tree level-order traversal.', 'Connected components ya minimum moves problems.'],
    steps: ['Start node ko queue mein daalo aur visited mark karo.', 'Front node nikalo; har unvisited neighbour ko distance + 1 dekar enqueue karo.', 'Target pehli baar mile toh unweighted shortest distance mil gaya.', 'Visited mark enqueue karte waqt karo.'],
    code: 'from collections import deque\n\ndef bfs(graph, start):\n    queue = deque([start])\n    distance = {start: 0}\n    while queue:\n        node = queue.popleft()\n        for neighbor in graph[node]:\n            if neighbor not in distance:\n                distance[neighbor] = distance[node] + 1\n                queue.append(neighbor)\n    return distance',
    note: 'Adjacency list mein har vertex/edge ek baar dekha jaata hai: O(V + E).',
    timeComplexity: 'O(V + E)', spaceComplexity: 'O(V)', hint: 'BFS shortest path tabhi guarantee karta hai jab edges unweighted hon ya sabka weight equal ho.',
    problems: [['Number of Islands', 'Medium'], ['Rotting Oranges', 'Medium'], ['Word Ladder', 'Hard']]
  },
  {
    name: 'Depth First Search (DFS)', group: 'GRAPH ALGORITHMS', icon: '↘', time: '14 min', level: 'Intermediate',
    intro: 'DFS ek path par depth mein jaata hai, phir dead end par backtrack karta hai. Recursion ya explicit stack se implement hota hai. Graph mein visited set zaroori hai kyunki cycles ho sakte hain.',
    analogy: 'Maze solve karte waqt ek corridor ko end tak follow karo; band ho toh pichhle junction par laut kar doosra raasta lo.',
    uses: ['Connected components, cycle detection aur reachability.', 'Grid mein islands/flood fill.', 'Backtracking aur tree traversals.'],
    steps: ['Start node ko visited mark karo.', 'Har unvisited neighbour par DFS call karo (ya stack mein push karo).', 'Visited set se cycle aur duplicate exploration rokho.', 'Har disconnected component cover karna ho toh har node se DFS start karo.'],
    code: 'def dfs(graph, start):\n    visited = set()\n\n    def visit(node):\n        if node in visited:\n            return\n        visited.add(node)\n        for neighbor in graph[node]:\n            visit(neighbor)\n\n    visit(start)\n    return visited',
    note: 'Adjacency list par O(V + E). Bahut deep graph ho toh iterative stack Python recursion limit se bachata hai.',
    timeComplexity: 'O(V + E)', spaceComplexity: 'O(V)', hint: 'Disconnected graph mein ek start node se sab reachable nahi; outer loop se har unvisited node cover karo.',
    problems: [['Number of Islands', 'Medium'], ['Course Schedule', 'Medium'], ['Clone Graph', 'Medium']]
  },
  {
    name: 'Topological Sort', group: 'GRAPH ALGORITHMS', icon: '⊳', time: '15 min', level: 'Advanced',
    intro: 'Topological order ek directed acyclic graph (DAG) ke nodes ko aise order karta hai ki har prerequisite pehle aaye. Cycle ho toh aisa order possible nahi.',
    analogy: 'Course plan: advanced class lene se pehle uski prerequisites complete karo. Valid schedule sab dependencies ka respect karta hai.',
    uses: ['Course prerequisites aur build dependency order.', 'Task scheduling with dependency constraints.', 'DAG mein dependency chain aur cycle check karna.'],
    steps: ['Har node ka indegree (incoming edges) count karo.', 'Indegree 0 nodes queue mein daalo—they have no pending prerequisite.', 'Node process karke neighbours ka indegree ghatao; 0 ho toh enqueue.', 'Processed node count V se kam ho toh graph mein cycle hai.'],
    code: 'from collections import deque\n\ndef topo_order(graph, indegree):\n    queue = deque(v for v in graph if indegree[v] == 0)\n    order = []\n    while queue:\n        node = queue.popleft()\n        order.append(node)\n        for nxt in graph[node]:\n            indegree[nxt] -= 1\n            if indegree[nxt] == 0:\n                queue.append(nxt)\n    return order if len(order) == len(graph) else []',
    note: 'Kahn algorithm har node aur edge ko ek baar process karta hai: O(V + E).',
    timeComplexity: 'O(V + E)', spaceComplexity: 'O(V)', hint: 'Empty order ko "no answer" samajhne se pehle check karo ki graph empty toh nahi; cycle detect karne ke liye processed count compare karo.',
    problems: [['Course Schedule', 'Medium'], ['Course Schedule II', 'Medium'], ['Alien Dictionary', 'Hard']]
  },
  {
    name: 'Disjoint Set Union (DSU)', group: 'GRAPH ALGORITHMS', icon: '⊔', time: '14 min', level: 'Advanced',
    intro: 'DSU (Union-Find) items ko disjoint groups mein rakhta hai. find(x) x ka group representative batata hai; union(a,b) unke groups ko mila deta hai. Path compression aur union by size operations ko lagbhag constant banate hain.',
    analogy: 'Different friend circles: pata karo do log ek hi circle mein hain ya nahi; naye connection par dono circles ko merge karo.',
    uses: ['Undirected graph mein connectivity aur cycle detection.', 'Kruskal minimum spanning tree.', 'Dynamic grouping / connected components count.'],
    steps: ['Har item ko initially apna parent do.', 'find mein parent links follow karo aur root tak jao.', 'Path compression se raste ke nodes ko seedha root se jodo.', 'Union mein chhote tree ko bade tree ke neeche attach karo.'],
    code: 'parent = list(range(5))\nsize = [1] * 5\n\ndef find(x):\n    if parent[x] != x:\n        parent[x] = find(parent[x])\n    return parent[x]\n\ndef union(a, b):\n    ra, rb = find(a), find(b)\n    if ra == rb: return False\n    if size[ra] < size[rb]: ra, rb = rb, ra\n    parent[rb] = ra\n    size[ra] += size[rb]\n    return True',
    note: 'Path compression + union by size ke saath operations amortized O(α(n))—practically constant.',
    timeComplexity: '~O(1) amortized', spaceComplexity: 'O(n)', hint: 'union false return kare toh dono endpoints pehle se connected the—undirected cycle ka clue.',
    problems: [['Number of Connected Components in an Undirected Graph', 'Medium'], ['Redundant Connection', 'Medium'], ['Accounts Merge', 'Medium']]
  },
  {
    name: "Dijkstra's Algorithm", group: 'GRAPH ALGORITHMS', icon: '↗', time: '16 min', level: 'Advanced',
    intro: 'Dijkstra weighted graph mein ek source se sab nodes ke shortest distances find karta hai, jab edge weights non-negative hon. Min-heap sabse promising next node choose karta hai.',
    analogy: 'Road map par har road ka travel time likha hai; ab tak sabse kam travel-time wale junction se hi aage explore karo.',
    uses: ['GPS/navigation mein shortest travel time/distance.', 'Non-negative cost wale network routes.', 'Source se all nodes tak cheapest path.'],
    steps: ['Source distance 0, baaki sab infinity rakho.', 'Min-heap mein (distance, node) dalo.', 'Minimum nikaal kar neighbours ko relax karo: shorter route mile toh update.', 'Stale heap entries skip karo; negative edge par Dijkstra use mat karo.'],
    code: 'import heapq\n\ndef dijkstra(graph, start):\n    dist = {start: 0}\n    heap = [(0, start)]\n    while heap:\n        cost, node = heapq.heappop(heap)\n        if cost > dist[node]: continue\n        for nxt, weight in graph[node]:\n            new_cost = cost + weight\n            if new_cost < dist.get(nxt, float("inf")):\n                dist[nxt] = new_cost\n                heapq.heappush(heap, (new_cost, nxt))\n    return dist',
    note: 'Adjacency list + binary heap: O((V + E) log V). Negative edges ke liye Bellman-Ford dekho.',
    timeComplexity: 'O((V + E) log V)', spaceComplexity: 'O(V + E)', hint: 'Heap se nikla hua old distance current dist se zyada ho toh us entry ko skip karo.',
    problems: [['Network Delay Time', 'Medium'], ['Path with Minimum Effort', 'Medium'], ['Cheapest Flights Within K Stops', 'Medium']]
  },
  {
    name: 'Minimum Spanning Tree (MST)', group: 'GRAPH ALGORITHMS', icon: '⌘', time: '16 min', level: 'Advanced',
    intro: 'MST connected, weighted, undirected graph ke sab nodes ko minimum total edge cost se jodta hai—exactly V-1 edges, koi cycle nahi. Kruskal edges ko cheapest-first try karta hai aur DSU se cycles rokta hai.',
    analogy: 'Shehron ko internet cables se connect karna: har city reachable ho, par total cable ka kharcha minimum ho.',
    uses: ['Road, power-grid ya network layout ka minimum cost design.', 'Clusters ko minimum cost par connect karna.', 'Weighted undirected graph connectivity problems.'],
    steps: ['Saari edges ko weight ke hisaab se sort karo.', 'Har edge ko cheapest se try karo.', 'DSU se check karo endpoints already connected toh cycle banti.', 'Different groups ho toh edge lo; V-1 edges par MST complete.'],
    code: 'edges = [(1, 0, 1), (3, 1, 2), (2, 0, 2)]\nparent = list(range(3))\ndef find(x):\n    if parent[x] != x: parent[x] = find(parent[x])\n    return parent[x]\n\ntotal = 0\nfor weight, a, b in sorted(edges):\n    ra, rb = find(a), find(b)\n    if ra != rb:\n        parent[ra] = rb\n        total += weight\nprint(total)  # 3',
    note: 'Kruskal ka time edges sorting se O(E log E) hota hai; DSU cycle checks fast karta hai.',
    timeComplexity: 'O(E log E)', spaceComplexity: 'O(V + E)', hint: 'MST aur shortest-path tree alag goals hain: MST total network edge cost minimize karta hai, har source-path nahi.',
    problems: [['Min Cost to Connect All Points', 'Medium'], ['Connecting Cities With Minimum Cost', 'Medium'], ['Optimize Water Distribution in a Village', 'Hard']]
  },
  {
    name: 'Greedy Algorithms', group: 'OPTIMIZATION & DP', icon: '↗', time: '14 min', level: 'Intermediate',
    intro: 'Greedy har step par locally best choice leta hai aur aage badhta hai. Yeh tabhi correct hai jab local choices se globally optimal answer prove ho sake—har problem par greedy kaam nahi karta.',
    analogy: 'Meeting rooms mein sabse pehle khatam hone wali meeting choose karo; isse agle meetings ke liye zyada jagah bachegi.',
    uses: ['Intervals schedule karna aur minimum rooms/resources.', 'Huffman coding, MST, aur kuch coin/change variants.', 'Jab ek local choice future options ko preserve karti ho.'],
    steps: ['Greedy choice define karo: earliest finish, cheapest, largest gain?', 'Counterexample dhoondo—kya local best se optimal answer miss hota?', 'Choice ke baad remaining problem ko smaller version samjho.', 'Correctness intuition (exchange argument) aur edge cases verify karo.'],
    code: 'intervals = [(1, 3), (2, 4), (3, 5), (6, 8)]\nintervals.sort(key=lambda item: item[1])\nchosen = []\nend = float("-inf")\n\nfor start, finish in intervals:\n    if start >= end:\n        chosen.append((start, finish))\n        end = finish\nprint(chosen)  # maximum non-overlapping meetings',
    note: 'Sort O(n log n), phir ek O(n) pass. Earliest-finish rule maximum compatible intervals deta hai.',
    timeComplexity: 'Often O(n log n)', spaceComplexity: 'Often O(1) extra', hint: 'Ek chhota brute-force counterexample try karo; greedy sahi hone ka proof important hai, confidence enough nahi.',
    problems: [['Maximum Subarray', 'Medium'], ['Jump Game', 'Medium'], ['Non-overlapping Intervals', 'Medium']]
  },
  {
    name: '1D Dynamic Programming (1D DP)', group: 'OPTIMIZATION & DP', icon: '▥', time: '16 min', level: 'Intermediate',
    intro: 'DP (dynamic programming) repeated subproblems ke answers store karta hai. 1D DP mein dp[i] aksar prefix/index i tak ka best answer hota hai. Recurrence batata hai current answer pichhle states se kaise banta hai.',
    analogy: 'Seedhiyan chadhte waqt har step tak pahunchne ke tareeqe note kar lo; aage ka step purane notes se nikalta hai, dobara saare tareeqe nahi ginne padte.',
    uses: ['Fibonacci, stairs aur house-robber style choices.', 'Minimum cost / maximum profit up to an index.', 'Recursion mein repeated subproblem ho toh memoization.'],
    steps: ['State define karo: dp[i] ka exact matlab ek sentence mein.', 'Base cases likho, jaise dp[0], dp[1].', 'Recurrence likho: dp[i] kis chhote state par depend karta?', 'Answer ka index confirm karo; phir memory optimize ho sakti hai.'],
    code: 'cost = [10, 15, 20, 5]\ndp = [0] * len(cost)\ndp[0], dp[1] = cost[0], cost[1]\n\nfor i in range(2, len(cost)):\n    dp[i] = cost[i] + min(dp[i - 1], dp[i - 2])\n\nprint(min(dp[-1], dp[-2]))',
    note: 'Har state ek baar compute hota hai: O(n) time. Is recurrence ko do variables se O(1) space tak reduce kiya ja sakta hai.',
    timeComplexity: 'O(n)', spaceComplexity: 'O(n), often reducible', hint: 'DP code likhne se pehle state aur recurrence ko paper par likho; unclear state se code bhi unclear hota hai.',
    problems: [['Climbing Stairs', 'Easy'], ['House Robber', 'Medium'], ['Coin Change', 'Medium']]
  },
  {
    name: '2D Dynamic Programming (2D DP)', group: 'OPTIMIZATION & DP', icon: '▦', time: '18 min', level: 'Advanced',
    intro: '2D DP mein state do dimensions par depend karta hai—jaise grid row/column, ya do strings ke index. dp[i][j] ka meaning pehle define karo; phir neighbours/pichhle prefixes se value fill karo.',
    analogy: 'Spreadsheet ki har cell ek chhote decision ka answer hai. Left, top ya diagonal cell se result aata hai, toh sheet ko sahi order mein bharna zaroori hai.',
    uses: ['Grid mein unique paths/minimum path sum.', 'Do strings ka longest common subsequence/edit distance.', 'Knapsack mein items aur remaining capacity ke choices.'],
    steps: ['Rows/columns decide karo aur dp[i][j] ka meaning define karo.', 'First row/column ke base cases initialize karo.', 'Recurrence mein match/mismatch ya up/left/diagonal cases likho.', 'Dependency order mein table fill karo; chhote inputs par table trace karo.'],
    code: 'grid = [[1, 3, 1], [1, 5, 1], [4, 2, 1]]\nrows, cols = len(grid), len(grid[0])\ndp = [[0] * cols for _ in range(rows)]\ndp[0][0] = grid[0][0]\n\nfor r in range(rows):\n    for c in range(cols):\n        if r: dp[r][c] = dp[r - 1][c] + grid[r][c]\n        if c:\n            left = dp[r][c - 1] + grid[r][c]\n            dp[r][c] = min(dp[r][c] or float("inf"), left)\nprint(dp[-1][-1])',
    note: 'Rows × columns cells ek baar fill hoti hain: O(mn) time aur O(mn) space.',
    timeComplexity: 'O(mn)', spaceComplexity: 'O(mn)', hint: 'Grid DP mein top-left se bottom-right jaate waqt first row/column ko carefully initialize karo.',
    problems: [['Unique Paths', 'Medium'], ['Longest Common Subsequence', 'Medium'], ['Edit Distance', 'Medium']]
  }
];

const icons = {
  code: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"></rect><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"></path></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"></path></svg>',
  left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg>',
  right: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg>'
};
const nav = document.getElementById('topic-nav');
const lesson = document.getElementById('lesson');
const search = document.getElementById('topic-search');
const completed = new Set(JSON.parse(localStorage.getItem('codeyatra-completed') || '[]'));
let activeIndex = 0;
let visibleIndexes = topics.map((_, index) => index);

function renderNav() {
  const query = search.value.trim().toLowerCase();
  visibleIndexes = topics.map((topic, index) => ({ topic, index }))
    .filter(({ topic }) => `${topic.name} ${topic.group}`.toLowerCase().includes(query))
    .map(({ index }) => index);
  const groups = [...new Set(visibleIndexes.map(index => topics[index].group))];
  nav.innerHTML = groups.map(group => `
    <div class="nav-group">
      <p class="nav-group-title">${group}</p>
      ${visibleIndexes.filter(index => topics[index].group === group).map(index => `
        <button class="topic-link ${index === activeIndex ? 'active' : ''}" data-topic="${index}" ${index === activeIndex ? 'aria-current="page"' : ''}>
          <span class="topic-number">${String(index + 1).padStart(2, '0')}</span>
          <span class="topic-link-name">${topics[index].name}</span>
          ${completed.has(index) ? '<span class="done-check" aria-label="Completed">✓</span>' : ''}
        </button>
      `).join('')}
    </div>
  `).join('') || '<p class="no-results">No topic found. Try another search.</p>';
  document.getElementById('topic-count').textContent = `${visibleIndexes.length} topic${visibleIndexes.length === 1 ? '' : 's'}`;
}

function renderLesson() {
  const topic = topics[activeIndex];
  const isDone = completed.has(activeIndex);
  const percent = Math.round(completed.size / topics.length * 100);
  document.getElementById('breadcrumb-topic').textContent = topic.name;
  document.getElementById('progress-label').textContent = `${completed.size} / ${topics.length} done`;
  lesson.innerHTML = `
    <section class="hero">
      <div class="hero-content">
        <div class="eyebrow"><span class="eyebrow-dot"></span>${topic.group} <span>·</span> TOPIC ${String(activeIndex + 1).padStart(2, '0')}</div>
        <h1>${topic.name}</h1>
        <p>${topic.intro}</p>
        <div class="hero-meta"><span>◷ <b>${topic.time}</b> read</span><span>◈ <b>${topic.level}</b></span><span>✓ <b>${topic.problems.length} practice problems</b></span></div>
      </div>
      <div class="hero-index"><span>${String(activeIndex + 1).padStart(2, '0')}</span> / 27</div>
    </section>

    <div class="content-grid">
      <article class="card concept-card">
        <div class="section-title-row"><span class="section-icon">✳</span><h2 class="section-title">The idea, simply</h2></div>
        <p class="section-kicker">CORE CONCEPT</p>
        <p class="concept-copy">${topic.intro}</p>
        <div class="analogy-box"><span class="analogy-icon">✦</span><div class="analogy-copy"><strong>Real-life connection</strong><br />${topic.analogy}</div></div>
      </article>
      <article class="card use-card">
        <div class="section-title-row"><span class="section-icon">↗</span><h2 class="section-title">When is this useful?</h2></div>
        <ul class="use-list">${topic.uses.map(use => `<li>${use}</li>`).join('')}</ul>
      </article>
    </div>

    <div class="lower-grid">
      <article class="card code-card">
        <div class="card-head">
          <div class="card-head-left"><span class="mini-icon">⌘</span><div><p class="card-kicker">SEE IT IN ACTION</p><h2 class="card-head-title">A small Python example</h2></div></div>
          <div class="card-head-left"><span class="language-pill">PYTHON 3</span><button class="copy-button" id="copy-code">${icons.code} Copy</button></div>
        </div>
        <div class="code-wrap"><pre><code id="code-sample"></code></pre></div>
        <div class="code-note">${topic.note}</div>
      </article>
      <article class="card practice-card">
        <div class="practice-head"><div class="section-title-row"><span class="section-icon">◎</span><h2 class="section-title">Practice these</h2></div><p class="practice-subtitle">Build confidence, one problem at a time.</p></div>
        <div class="problem-list">${topic.problems.map(([name, difficulty], index) => `<div class="problem-row"><span class="problem-number">${String(index + 1).padStart(2, '0')}</span><span class="problem-name">${name}</span><span class="problem-difficulty ${difficulty.toLowerCase()}">${difficulty}</span></div>`).join('')}</div>
        <div class="problem-note">LeetCode-style practice picks · Open these problem titles on your preferred platform.</div>
      </article>
    </div>

    <article class="card steps-card">
      <div class="steps-layout">
        <div>
          <div class="section-title-row"><span class="section-icon">→</span><h2 class="section-title">How to approach a problem</h2></div>
          <ol class="steps-list">${topic.steps.map(step => `<li>${step}</li>`).join('')}</ol>
        </div>
        <div>
          <div class="complexity-box">
            <h3>COMPLEXITY CHEAT SHEET</h3>
            <div class="complexity-row"><span>Typical time</span><b>${topic.timeComplexity}</b></div>
            <div class="complexity-row"><span>Extra space</span><b>${topic.spaceComplexity}</b></div>
          </div>
          <div class="tip-box"><strong>Beginner tip:</strong> ${topic.hint}</div>
        </div>
      </div>
    </article>

    <div class="lesson-controls">
      <div class="lesson-progress"><span>${String(activeIndex + 1).padStart(2, '0')} / 27</span><div class="progress-track"><div class="progress-fill" style="width:${percent}%"></div></div><span>${percent}% complete</span></div>
      <div class="lesson-actions">
        <button class="nav-button" data-move="-1" ${activeIndex === 0 ? 'disabled' : ''}>${icons.left} Previous</button>
        <button class="complete-button ${isDone ? 'completed' : ''}" id="mark-complete">${isDone ? icons.check + ' Completed' : 'Mark as done ' + icons.check}</button>
        <button class="nav-button" data-move="1" ${activeIndex === topics.length - 1 ? 'disabled' : ''}>Next ${icons.right}</button>
      </div>
    </div>
  `;
  document.getElementById('code-sample').textContent = topic.code;
  renderNav();
}

function setTopic(index) {
  if (index < 0 || index >= topics.length) return;
  activeIndex = index;
  renderLesson();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  closeMenu();
}

function closeMenu() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('mobile-backdrop').classList.remove('visible');
  document.getElementById('menu-toggle').setAttribute('aria-expanded', 'false');
}

nav.addEventListener('click', event => {
  const button = event.target.closest('[data-topic]');
  if (button) setTopic(Number(button.dataset.topic));
});
search.addEventListener('input', renderNav);
lesson.addEventListener('click', async event => {
  const move = event.target.closest('[data-move]');
  if (move && !move.disabled) setTopic(activeIndex + Number(move.dataset.move));
  if (event.target.closest('#mark-complete')) {
    if (completed.has(activeIndex)) completed.delete(activeIndex);
    else completed.add(activeIndex);
    localStorage.setItem('codeyatra-completed', JSON.stringify([...completed]));
    renderLesson();
  }
  if (event.target.closest('#copy-code')) {
    const button = document.getElementById('copy-code');
    try {
      await navigator.clipboard.writeText(topics[activeIndex].code);
      button.innerHTML = `${icons.check} Copied!`;
      setTimeout(() => { if (document.body.contains(button)) button.innerHTML = `${icons.code} Copy`; }, 1500);
    } catch {
      button.textContent = 'Copy unavailable';
    }
  }
});
document.getElementById('menu-toggle').addEventListener('click', () => {
  const open = document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('mobile-backdrop').classList.toggle('visible', open);
  document.getElementById('menu-toggle').setAttribute('aria-expanded', String(open));
});
document.getElementById('mobile-backdrop').addEventListener('click', closeMenu);
document.getElementById('progress-pill').addEventListener('click', () => {
  const firstIncomplete = topics.findIndex((_, index) => !completed.has(index));
  if (firstIncomplete !== -1) setTopic(firstIncomplete);
});
document.addEventListener('keydown', event => {
  if (event.key === '/' && document.activeElement !== search && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    event.preventDefault();
    search.focus();
  }
  if (event.key === 'Escape') {
    search.blur();
    closeMenu();
  }
});

renderLesson();
