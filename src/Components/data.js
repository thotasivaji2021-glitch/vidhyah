import sum1 from './images/sums/sum1.jpg';

export const sumsData = [
  {
    id: 1,
    title: "Two Sum",
    difficulty: "easy",
    level: "Easy",
    companies: [ "Adobe", "Aetion", "Affirm", "Airbnb", "Alibaba", "Amazon", "Apple", "Audible", "Baidu", "BlackRock", "Bloomberg", "Booking.com", "Box", "ByteDance", "Cisco", "Citadel", "Citrix", "Deutsche Bank", "DiDi", "Drawbridge", "Dropbox", "eBay", "EMC", "Expedia", "Facebook", "FactSet", "GE Digital", "GoDaddy", "Goldman Sachs", "Google", "Groupon", "Huawei", "IBM", "Indeed", "Intel", "Intuit", "caMorgan", "LinkedIn", "Lyft", "MAQ Software", "Mathworks", "Microsoft", "Morgan Stanley", "NetEase", "Nvidia", "Oracle", "Paypal", "Qualcomm", "Quora", "Radius", "Roblox", "Salesforce", "Samsung", "SAP", "ServiceNow", "Snapchat", "Splunk", "Spotify", "Tableau", "Tencent", "Twilio", "Twitter Two Sigma Uber Valve Visa VMware Walmart Labs Wayfair Wish Works Applications Yahoo Yandex Yelp Zillow Zoho "], 
      image: sum1,
    description: "Given an array of integers, return indices of the two numbers such that they add up to a specific target.",
    explanation: {
      approach: "Hash Map (One Pass)",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      steps: [
        "1. Create empty hash map to store number → index pairs",
        "2. For each number at index i:",
        "   - Calculate complement = target - nums[i]",
        "   - If complement exists in map, return [map[complement], i]",
        "   - Else add nums[i] → i to map",
        "3. Return empty array if no solution found"
      ],
      example: {
        input: "nums = [2,7,11,15], target = 9",
        trace: [
          "i=0, num=2, complement=7 → map={2:0}",
          "i=1, num=7, complement=2 → FOUND in map! Return [0,1]"
        ],
        output: "[0,1]"
      }
    },
    output: "[0, 1]",
    code: {
      java: `import java.util.*;

public class TwoSum {
  public int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> map = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
      int complement = target - nums[i];
      if (map.containsKey(complement)) {
        return new int[]{map.get(complement), i};
      }
      map.put(nums[i], i);
    }
    return new int[0];
  }
}`,
      python: `def twoSum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []`,
      cpp: `#include <unordered_map>
#include <vector>
using namespace std;

vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> mp;
    for (int i = 0; i < nums.size(); ++i) {
        int complement = target - nums[i];
        if (mp.count(complement)) {
            return {mp[complement], i};
        }
        mp[nums[i]] = i;
    }
    return {};
}`
    }
  },
  {
    id: 3,
    title: "Longest Substring Without Repeating Characters",
    difficulty: "medium",
    level: "Medium",
    companies: [
      "Adobe",
      "Alation",
      "Alibaba",
      "Amazon",
      "Apple",
      "Atlassian",
      "Baidu",
      "Bloomberg",
      "ByteDance",
      "Cisco",
      "eBay",
      "Expedia",
      "Facebook",
      "Goldman Sachs",
      "Google",
      "Huawei",
      "Microsoft",
      "Oracle",
      "Paypal",
      "Salesforce",
      "Samsung",
      "SAP",
      "Snapchat",
      "Tencent",
      "Twitch",
      "Uber",
      "VMware",
      "Walmart Labs",
      "Yahoo",
      "Yandex",
      "Yelp",
      "Zoho"
    ],
    image: sum1,
    description:
      "Given a string s, find the length of the longest substring without repeating characters.",
    explanation: {
      approach: "Sliding Window with Hash Map / Set",
      timeComplexity: "O(n)",
      spaceComplexity: "O(min(n, m))  // m = character set size",
      steps: [
        "1. Use two pointers (left and right) to represent a sliding window over the string.",
        "2. Maintain a hash map (or array) charIndex to store the last seen index of each character.",
        "3. Iterate right from 0 to n-1:",
        "   - If s[right] has been seen and its last index >= left, move left to lastIndex + 1 to ensure no duplicates in the window.",
        "   - Update last seen index of s[right] to right.",
        "   - Update answer = max(answer, right - left + 1) as current window length.",
        "4. Return the maximum length found."
      ],
      example: {
        input: 's = "pwwkew"',
        trace: [
          'Start: left=0, right=0, window="p", maxLen=1',
          'right=1, s[1]="w", window="pw", maxLen=2',
          'right=2, s[2]="w" seen at 1, move left to 2, window="w", maxLen=2',
          'right=3, s[3]="k", window="wk", maxLen=2',
          'right=4, s[4]="e", window="wke", maxLen=3',
          'right=5, s[5]="w" seen at 2 but < left, window="wkew", maxLen=3'
        ],
        output: "3"
      }
    },
    output: "3",
    code: {
      java: `import java.util.*;

public class LongestSubstringWithoutRepeatingCharacters {
  public int lengthOfLongestSubstring(String s) {
    Map<Character, Integer> lastIndex = new HashMap<>();
    int left = 0;
    int maxLen = 0;

    for (int right = 0; right < s.length(); right++) {
      char c = s.charAt(right);
      if (lastIndex.containsKey(c) && lastIndex.get(c) >= left) {
        left = lastIndex.get(c) + 1;
      }
      lastIndex.put(c, right);
      maxLen = Math.max(maxLen, right - left + 1);
    }

    return maxLen;
  }
}`,
      python: `def lengthOfLongestSubstring(s: str) -> int:
    last_index = {}
    left = 0
    max_len = 0

    for right, ch in enumerate(s):
        if ch in last_index and last_index[ch] >= left:
            left = last_index[ch] + 1
        last_index[ch] = right
        max_len = max(max_len, right - left + 1)

    return max_len`,
      cpp: `#include <unordered_map>
#include <string>
using namespace std;

int lengthOfLongestSubstring(const string& s) {
    unordered_map<char, int> lastIndex;
    int left = 0;
    int maxLen = 0;

    for (int right = 0; right < (int)s.size(); ++right) {
        char c = s[right];
        if (lastIndex.count(c) && lastIndex[c] >= left) {
            left = lastIndex[c] + 1;
        }
        lastIndex[c] = right;
        maxLen = max(maxLen, right - left + 1);
    }

    return maxLen;
}`
    }
  }
 ,
  {
    id: 2,
    title: "Add Two Numbers",
    difficulty: "medium",
    level: "Medium",
    companies: [
      "Adobe",
      "Aetion",
      "Airbnb",
      "Alibaba",
      "Amazon",
      "Apple",
      "Baidu",
      "Bloomberg",
      "ByteDance",
      "Capital One",
      "Cisco",
      "Facebook",
      "Flipkart",
      "GoDaddy",
      "Google",
      "Grab",
      "Huawei",
      "IBM",
      "Intel",
      "Lyft",
      "Mathworks",
      "Microsoft",
      "Nvidia",
      "Oracle",
      "Paypal",
      "Qualcomm",
      "Redfin",
      "SAP",
      "ServiceNow",
      "Tencent",
      "Uber",
      "VMware",
      "Wish",
      "Yahoo",
      "Yandex",
      "Zoho"
    ],
    image: sum1,
    description: "You are given two non-empty linked lists representing two non-negative integers. The digits are stored in reverse order and each of their nodes contain a single digit. Add the two numbers and return it as a linked list.",
    explanation: {
      approach: "Simulate Addition with Carry",
      timeComplexity: "O(max(m,n))",
      spaceComplexity: "O(max(m,n))  // for result list",
      steps: [
        "1. Initialize dummy head node and current pointer for result list.",
        "2. Initialize carry = 0.",
        "3. While either list has nodes or carry exists:",
        "   - Get digit1 = l1.val if l1 exists else 0",
        "   - Get digit2 = l2.val if l2 exists else 0",
        "   - Calculate sum = digit1 + digit2 + carry",
        "   - Create new node with val = sum % 10",
        "   - Update carry = sum / 10",
        "   - Move pointers: l1, l2, and current.next",
        "4. Return dummy.next as result."
      ],
      example: {
        input: 'l1 = [2,4,3], l2 = [5,6,4]  // represents 342 + 465',
        trace: [
          'carry=0: 2+5=7 → node(7), carry=0, lists: [4,3] + [6,4]',
          'carry=0: 4+6=10 → node(0), carry=1, lists: [3] + [4]',
          'carry=1: 3+4+1=8 → node(8), carry=0, lists: [] + []',
          'Result: 7→0→8  // represents 807'
        ],
        output: "[7,0,8]"
      }
    },
    output: "7 -> 0 -> 8",
    code: {
      java: `/**
 * Definition for singly-linked list.
 * public class ListNode {
 *     int val;
 *     ListNode next;
 *     ListNode() {}
 *     ListNode(int val) { this.val = val; }
 *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }
 * }
 */
class Solution {
    public ListNode addTwoNumbers(ListNode l1, ListNode l2) {
        ListNode dummy = new ListNode(0);
        ListNode curr = dummy;
        int carry = 0;
        
        while (l1 != null || l2 != null || carry != 0) {
            int sum = carry;
            if (l1 != null) {
                sum += l1.val;
                l1 = l1.next;
            }
            if (l2 != null) {
                sum += l2.val;
                l2 = l2.next;
            }
            
            curr.next = new ListNode(sum % 10);
            carry = sum / 10;
            curr = curr.next;
        }
        
        return dummy.next;
    }
}`,
      python: `class Solution:
    def addTwoNumbers(self, l1: Optional[ListNode], l2: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(0)
        curr = dummy
        carry = 0
        
        while l1 or l2 or carry:
            v1 = v2 = 0
            if l1:
                v1 = l1.val
                l1 = l1.next
            if l2:
                v2 = l2.val
                l2 = l2.next
                
            carry, val = divmod(v1 + v2 + carry, 10)
            curr.next = ListNode(val)
            curr = curr.next
            
        return dummy.next`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode() : val(0), next(nullptr) {}
 *     ListNode(int x) : val(x), next(nullptr) {}
 *     ListNode(int x, ListNode *next) : val(x), next(next) {}
 * };
 */
class Solution {
public:
    ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) {
        ListNode* dummy = new ListNode(0);
        ListNode* curr = dummy;
        int carry = 0;
        
        while (l1 || l2 || carry) {
            int sum = carry;
            if (l1) {
                sum += l1->val;
                l1 = l1->next;
            }
            if (l2) {
                sum += l2->val;
                l2 = l2->next;
            }
            
            curr->next = new ListNode(sum % 10);
            carry = sum / 10;
            curr = curr->next;
        }
        
        return dummy->next;
    }
};`
    }
  },
  {
    id: 4,
    title: "Median of Two Sorted Arrays",
    difficulty: "hard",
    level: "Hard",
    companies: [
      "Adobe",
      "Airbnb",
      "Alibaba",
      "Amazon",
      "Apple",
      "Baidu",
      "Bloomberg",
      "DiDi",
      "Dropbox",
      "eBay",
      "Facebook",
      "Garena",
      "GoDaddy",
      "Goldman Sachs",
      "Google",
      "Houzz",
      "Hulu",
      "Microsoft",
      "Oracle",
      "Rubrik",
      "Tencent",
      "Two Sigma",
      "Uber",
      "Visa",
      "VMware",
      "Walmart Labs",
      "Yahoo",
      "Zenefits",
      "Zillow",
      "Zulily"
    ],
    image: sum1,
    description: "There are two sorted arrays nums1 and nums2 of size m and n respectively. Find the median of the two sorted arrays. The overall run time complexity should be O(log (m+n)).",
    explanation: {
      approach: "Binary Search (Partitioning)",
      timeComplexity: "O(log(min(m,n)))",
      spaceComplexity: "O(1)",
      steps: [
        "1. Ensure nums1 is the shorter array (swap if needed)",
        "2. Binary search on partition index i (0 to m) for nums1",
        "3. Calculate partition j = (m + n + 1) / 2 - i for nums2",
        "4. Check partition validity:",
        "   - leftMax1 = nums1[i-1], leftMax2 = nums2[j-1]",
        "   - rightMin1 = nums1[i], rightMin2 = nums2[j]",
        "   - Conditions: leftMax1 <= rightMin2 AND leftMax2 <= rightMin1",
        "5. If valid, calculate median:",
        "   - Even total: (max(leftMax1,leftMax2) + min(rightMin1,rightMin2)) / 2",
        "   - Odd total: max(leftMax1,leftMax2)",
        "6. Adjust search: left if leftMax1 > rightMin2, right otherwise"
      ],
      example: {
        input: 'nums1 = [1,3], nums2 = [2]',
        trace: [
          'm=2, n=1, total=3 (odd), half=(3+1)/2=2',
          'Try i=1: j=2-1=1 → L1=1, R1=3, L2=2, R2=∞',
          'Check: 1≤2 ✓ AND 2≤3 ✓ → Valid partition!',
          'Median = max(1,2) = 2.0'
        ],
        output: "2.0"
      }
    },
    output: "2.0",
    code: {
      java: `class Solution {
    public double findMedianSortedArrays(int[] nums1, int[] nums2) {
        if (nums1.length > nums2.length) {
            return findMedianSortedArrays(nums2, nums1);
        }
        int m = nums1.length;
        int n = nums2.length;
        int left = 0, right = m;
        
        while (left <= right) {
            int i = (left + right) / 2;
            int j = (m + n + 1) / 2 - i;
            
            int leftMax1 = (i > 0 ? nums1[i-1] : Integer.MIN_VALUE);
            int rightMin1 = (i < m ? nums1[i] : Integer.MAX_VALUE);
            int leftMax2 = (j > 0 ? nums2[j-1] : Integer.MIN_VALUE);
            int rightMin2 = (j < n ? nums2[j] : Integer.MAX_VALUE);
            
            if (leftMax1 <= rightMin2 && leftMax2 <= rightMin1) {
                if ((m + n) % 2 == 0) {
                    return (Math.max(leftMax1, leftMax2) + Math.min(rightMin1, rightMin2)) / 2.0;
                }
                return Math.max(leftMax1, leftMax2);
            } else if (leftMax1 > rightMin2) {
                right = i - 1;
            } else {
                left = i + 1;
            }
        }
        return 0.0;
    }
}`,
      python: `class Solution:
    def findMedianSortedArrays(self, nums1, nums2):
        if len(nums1) > len(nums2):
            nums1, nums2 = nums2, nums1
        
        m, n = len(nums1), len(nums2)
        left, right = 0, m
        
        while left <= right:
            i = (left + right) // 2
            j = (m + n + 1) // 2 - i
            
            left_max1 = nums1[i-1] if i > 0 else float('-inf')
            right_min1 = nums1[i] if i < m else float('inf')
            left_max2 = nums2[j-1] if j > 0 else float('-inf')
            right_min2 = nums2[j] if j < n else float('inf')
            
            if left_max1 <= right_min2 and left_max2 <= right_min1:
                if (m + n) % 2 == 0:
                    return (max(left_max1, left_max2) + min(right_min1, right_min2)) / 2
                return max(left_max1, left_max2)
            elif left_max1 > right_min2:
                right = i - 1
            else:
                left = i + 1
        
        return 0.0`,
      cpp: `#include <algorithm>
using namespace std;

class Solution {
public:
    double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {
        int m = nums1.size(), n = nums2.size();
        if (m > n) return findMedianSortedArrays(nums2, nums1);
        
        int left = 0, right = m;
        while (left <= right) {
            int i = (left + right) / 2;
            int j = (m + n + 1) / 2 - i;
            
            int leftMax1 = (i > 0 ? nums1[i-1] : INT_MIN);
            int rightMin1 = (i < m ? nums1[i] : INT_MAX);
            int leftMax2 = (j > 0 ? nums2[j-1] : INT_MIN);
            int rightMin2 = (j < n ? nums2[j] : INT_MAX);
            
            if (leftMax1 <= rightMin2 && leftMax2 <= rightMin1) {
                if ((m + n) % 2 == 0) {
                    return (max(leftMax1, leftMax2) + min(rightMin1, rightMin2)) / 2.0;
                }
                return max(leftMax1, leftMax2);
            } else if (leftMax1 > rightMin2) {
                right = i - 1;
            } else {
                left = i + 1;
            }
        }
        return 0.0;
    }
};`
    }
  }
 ,
 
  {
    id: 5,
    title: "Longest Palindromic Substring",
    difficulty: "medium",
    level: "Medium",
    companies: [
      "Adobe",
      "Airbnb",
      "Alibaba",
      "Amazon",
      "Apple",
      "Baidu",
      "Bloomberg",
      "Cisco",
      "eBay",
      "Facebook",
      "GoDaddy",
      "Google",
      "Huawei",
      "caMorgan",
      "Mathworks",
      "Microsoft",
      "Oracle",
      "Pure Storage",
      "Roblox",
      "Samsung",
      "SAP",
      "ServiceNow",
      "Tencent",
      "Uber",
      "VMware",
      "Walmart Labs",
      "Wayfair",
      "Yahoo",
      "Yandex"
    ],
    image: sum1,
    description: "Given a string s, find the longest palindromic substring in s. You may assume that the maximum length of s is 1000.",
    explanation: {
      approach: "Expand Around Center (Manacher's Algorithm Optimized)",
      timeComplexity: "O(n²)",
      spaceComplexity: "O(1)",
      steps: [
        "1. For each index i in string, treat as center of potential palindrome",
        "2. Expand around 2 centers per position:",
        "   - Odd length: center at i (i, i)",
        "   - Even length: center between i,i+1 (i, i+1)",
        "3. While characters match at both ends of expanding window, continue",
        "4. Track longest palindrome found (start index, length)",
        "5. Return substring from longest palindrome's start to end"
      ],
      example: {
        input: 's = "babad"',
        trace: [
          'i=1 "a": odd→"aba"(3) ✓',
          'i=2 "b": odd→"bab"(3) ✓',
          'Longest found: "bab" or "aba" (length 3)'
        ],
        output: '"bab"'
      },
      example: [
        {
          num: 1,
          input: 's = "babad"',
          trace: [
            'i=1 "a": odd→"aba"(3) ✓',
            'i=2 "b": odd→"bab"(3) ✓',
            'Longest found: "bab" or "aba" (length 3)'
          ],
          output: '"bab"'
        },
        {
          num: 2,
          input: 's = "cbbd"',
          trace: [
            'i=1 "b": even→left=1,right=2',
            's[1]="b" == s[2]="b" ✓',
            'Expand: left=0,right=3 → s[0]="c" != s[3]="d" ✗',
            'Longest: "bb" (length 2)'
          ],
          output: '"bb"'
        },
        {
          num: 3,
          input: 's = "a"',
          trace: [
            'Single character is always palindrome',
            'i=0 "a": odd→"a"(1)',
            'Longest: "a" (length 1)'
          ],
          output: '"a"'
        },
        {
          num: 4,
          input: 's = "ac"',
          trace: [
            'i=0 "a": odd→"a"(1), even→left=0,right=1',
            's[0]="a" != s[1]="c" ✗ (length 0)',
            'i=1 "c": odd→"c"(1), even→out of bounds',
            'No matching pairs, longest single char'
          ],
          output: '"a"'
        }
      ]
    },
    output: '"bab"',
    code: {
      java: `class Solution {
    public String longestPalindrome(String s) {
        int len = s.length();
        if (len < 2) return s;
        
        int start = 0, maxLen = 1;
        
        for (int i = 0; i < len; i++) {
            // Odd length palindromes
            int l1 = expandAroundCenter(s, i, i);
            // Even length palindromes
            int l2 = expandAroundCenter(s, i, i + 1);
            int l = Math.max(l1, l2);
            
            if (l > maxLen) {
                maxLen = l;
                start = i - (l - 1) / 2;
            }
        }
        return s.substring(start, start + maxLen);
    }
    
    private int expandAroundCenter(String s, int left, int right) {
        while (left >= 0 && right < s.length() && s.charAt(left) == s.charAt(right)) {
            left--;
            right++;
        }
        return right - left - 1;
    }
}`,
      python: `class Solution:
    def longestPalindrome(self, s: str) -> str:
        if len(s) < 2:
            return s
        
        start, max_len = 0, 1
        
        def expand_around_center(left, right):
            while left >= 0 and right < len(s) and s[left] == s[right]:
                left -= 1
                right += 1
            return right - left - 1
        
        for i in range(len(s)):
            len1 = expand_around_center(i, i)      # odd
            len2 = expand_around_center(i, i + 1)  # even
            length = max(len1, len2)
            
            if length > max_len:
                max_len = length
                start = i - (length - 1) // 2
        
        return s[start:start + max_len]`,
      cpp: `class Solution {
public:
    string longestPalindrome(string s) {
        int n = s.size();
        if (n < 2) return s;
        
        int start = 0, maxLen = 1;
        
        auto expandAroundCenter = [&](int left, int right) -> int {
            while (left >= 0 && right < n && s[left] == s[right]) {
                left--;
                right++;
            }
            return right - left - 1;
        };
        
        for (int i = 0; i < n; i++) {
            int len1 = expandAroundCenter(i, i);     // odd
            int len2 = expandAroundCenter(i, i + 1); // even
            int len = max(len1, len2);
            
            if (len > maxLen) {
                maxLen = len;
                start = i - (len - 1) / 2;
            }
        }
        return s.substr(start, maxLen);
    }
};`
    }
  }
 ,
  {
    id: 6,
    title: "ZigZag Conversion",
    difficulty: "medium",
    level: "Medium",
    companies: [
      "Adobe",
      "Amazon",
      "Apple",
      "Bloomberg",
      "Facebook",
      "Google",
      "Microsoft",
      "Paypal",
      "Quantcast",
      "Tencent"
    ],
    image: sum1,
    description: 'The string "PAYPALISHIRING" is written in a zigzag pattern on a given number of rows and then read line by line.',
    explanation: {
      approach: "Direct Row Construction",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      steps: [
        "1. If numRows == 1, return original string",
        "2. Create array of numRows strings to build each row",
        "3. Track current row = 0, goingDown = true",
        "4. Iterate through each character in string:",
        "   - Append to current row string",
        "   - If goingDown and row == numRows-1: change direction",
        "   - If !goingDown and row == 0: change direction",
        "   - Increment/decrement row based on direction",
        "5. Concatenate all row strings and return"
      ],
      example: {
        input: 's = "PAYPALISHIRING", numRows = 3',
        trace: [
          'Row 0: P.....A...H...N',
          'Row 1: A.P.L.S.I.I.G',
          'Row 2: ..Y...I...R',
          'Final: "PAHNAPLSIIGYIR"'
        ],
        output: '"PAHNAPLSIIGYIR"'
      },
      example: [
        {
          num: 1,
          input: 's = "PAYPALISHIRING", numRows = 3',
          trace: [
            'Row 0: P.....A...H...N',
            'Row 1: A.P.L.S.I.I.G',
            'Row 2: ..Y...I...R',
            'Final: "PAHNAPLSIIGYIR"'
          ],
          output: '"PAHNAPLSIIGYIR"'
        },
        {
          num: 2,
          input: 's = "PAYPALISHIRING", numRows = 4',
          trace: [
            'Row 0: P.....I....N',
            'Row 1: A...L.S..I.G',
            'Row 2: Y.A...H.R',
            'Row 3: .....P....I',
            'Final: "PINALSIGYAHRPI"'
          ],
          output: '"PINALSIGYAHRPI"'
        },
        {
          num: 3,
          input: 's = "ABCD", numRows = 2',
          trace: [
            'Row 0: A...C',
            'Row 1: B.D',
            'Final: "ACBD"'
          ],
          output: '"ACBD"'
        },
        {
          num: 4,
          input: 's = "PAYPALISHIRING", numRows = 1',
          trace: [
            'Single row: entire string unchanged',
            'Final: original string'
          ],
          output: '"PAYPALISHIRING"'
        }
      ]
    },
    output: '"PAHNAPLSIIGYIR"',
    code: {
      java: `class Solution {
    public String convert(String s, int numRows) {
        if (numRows == 1 || numRows >= s.length()) return s;
        
        String[] rows = new String[numRows];
        for (int i = 0; i < numRows; i++) {
            rows[i] = "";
        }
        
        int row = 0, goingDown = 1;
        for (char c : s.toCharArray()) {
            rows[row] += c;
            if (row == 0 || row == numRows - 1) goingDown ^= 1;
            row += goingDown == 1 ? 1 : -1;
        }
        
        StringBuilder result = new StringBuilder();
        for (String r : rows) {
            result.append(r);
        }
        return result.toString();
    }
}`,
      python: `class Solution:
    def convert(self, s: str, numRows: int) -> str:
        if numRows == 1 or numRows >= len(s):
            return s
        
        rows = [""] * numRows
        row, going_down = 0, 1
        
        for c in s:
            rows[row] += c
            if row == 0 or row == numRows - 1:
                going_down *= -1
            row += going_down
        
        return "".join(rows)`,
      cpp: `class Solution {
public:
    string convert(string s, int numRows) {
        if (numRows == 1 || numRows >= s.size()) return s;
        
        vector<string> rows(numRows);
        int row = 0, goingDown = 1;
        
        for (char c : s) {
            rows[row] += c;
            if (row == 0 || row == numRows - 1) goingDown *= -1;
            row += goingDown;
        }
        
        string result;
        for (string& r : rows) {
            result += r;
        }
        return result;
    }
};`
    }
  },
  {
    id: 7,
    title: "Reverse Integer",
    difficulty: "easy",
    level: "Easy",
    companies: [
      "Adobe",
      "Airbnb",
      "Alibaba",
      "Amazon",
      "Apple",
      "Barclays",
      "Bloomberg",
      "Cisco",
      "Facebook",
      "Google",
      "caMorgan",
      "Lyft",
      "Microsoft",
      "NetEase",
      "Oracle",
      "Uber",
      "Yahoo"
    ],
    image: sum1,
    description: "Given a 32-bit signed integer, reverse digits of an integer. Return 0 if result overflows 32-bit signed integer range [-2^31, 2^31-1].",
    explanation: {
      approach: "Mathematical Reversal with Overflow Check",
      timeComplexity: "O(log n)",
      spaceComplexity: "O(1)",
      steps: [
        "1. Handle negative numbers: track sign, work with absolute value",
        "2. Initialize reversed = 0",
        "3. While num > 0:",
        "   - digit = num % 10",
        "   - Check overflow: reversed * 10 + digit > MAX → return 0",
        "   - reversed = reversed * 10 + digit",
        "   - num = num / 10",
        "4. Return sign * reversed",
        "5. MAX = 2^31-1 = 2147483647, MIN = -2^31 = -2147483648"
      ],
      example: {
        input: 'x = 123',
        trace: [
          '123 → digit=3, rev=3, x=12',
          '12 → digit=2, rev=32, x=1',
          '1 → digit=1, rev=321, x=0',
          'Result: 321'
        ],
        output: "321"
      },
      example: [
        {
          num: 1,
          input: 'x = 123',
          trace: [
            '123 → digit=3, rev=3, x=12',
            '12 → digit=2, rev=32, x=1',
            '1 → digit=1, rev=321, x=0'
          ],
          output: "321"
        },
        {
          num: 2,
          input: 'x = -123',
          trace: [
            'sign=-1, abs=123',
            '123 → digit=3, rev=3, x=12',
            '12 → digit=2, rev=32, x=1',
            '1 → digit=1, rev=321, x=0',
            'Final: -1 * 321 = -321'
          ],
          output: "-321"
        },
        {
          num: 3,
          input: 'x = 120',
          trace: [
            '120 → digit=0, rev=0, x=12',
            '12 → digit=2, rev=2, x=1',
            '1 → digit=1, rev=21, x=0'
          ],
          output: "21"
        },
        {
          num: 4,
          input: 'x = 2147483647 (2^31-1)',
          trace: [
            'Last step: rev=7463847412 > 2147483647',
            'Overflow detected → return 0'
          ],
          output: "0"
        }
      ]
    },
    output: "321",
    code: {
      java: `class Solution {
    public int reverse(int x) {
        int rev = 0;
        while (x != 0) {
            int digit = x % 10;
            x /= 10;
            
            if (rev > Integer.MAX_VALUE/10 || 
                (rev == Integer.MAX_VALUE / 10 && digit > 7)) {
                return 0;
            }
            if (rev < Integer.MIN_VALUE/10 || 
                (rev == Integer.MIN_VALUE / 10 && digit < -8)) {
                return 0;
            }
            
            rev = rev * 10 + digit;
        }
        return rev;
    }
}`,
      python: `class Solution:
    def reverse(self, x: int) -> int:
        rev, x_abs = 0, abs(x)
        
        while x_abs > 0:
            digit = x_abs % 10
            x_abs //= 10
            
            # Overflow check
            if rev > (2**31 - 1) // 10 or \
               (rev == (2**31 - 1) // 10 and digit > 7):
                return 0
            
            rev = rev * 10 + digit
        
        result = rev if x >= 0 else -rev
        return result if result > -(2**31) else 0`,
      cpp: `class Solution {
public:
    int reverse(int x) {
        long long rev = 0;
        while (x != 0) {
            int digit = x % 10;
            x /= 10;
            
            if (rev > INT_MAX/10 || 
                (rev == INT_MAX/10 && digit > 7)) {
                return 0;
            }
            if (rev < INT_MIN/10 || 
                (rev == INT_MIN/10 && digit < -8)) {
                return 0;
            }
            
            rev = rev * 10 + digit;
        }
        return rev;
    }
};`
    }
  },{
  id: 8,
  title: "Palindrome Number",
  difficulty: "easy",
  level: "Easy",
  companies: [
    "Adobe",
    "Amazon",
    "Apple",
    "Bloomberg",
    "Facebook",
    "Goldman Sachs",
    "Google",
    "caMorgan",
    "Microsoft",
    "Oracle",
    "Yahoo"
  ],
  image: sum1,
  description: "Determine whether an integer is a palindrome. An integer is a palindrome when it reads the same backward as forward. Solve without converting to string.",
  explanation: {
    approach: "Reverse and Compare (Math Only)",
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
    steps: [
      "1. Handle edge cases: negative numbers → false (sign breaks palindrome)",
      "2. Reverse half the digits and compare with original",
      "3. While x > reversed:",
      "   - digit = x % 10",
      "   - reversed = reversed * 10 + digit",
      "   - x /= 10",
      "4. For even digits: x == reversed",
      "5. For odd digits: x == reversed / 10 (ignore middle digit)",
      "6. Return true if palindrome"
    ],
    example: {
      input: 'x = 121',
      trace: [
        'x=121, rev=0',
        'digit=1, rev=1, x=12',
        'digit=2, rev=12, x=1',
        'digit=1, rev=121, x=0',
        '121 == 121 ✓ → true'
      ],
      output: "true"
    },
    example: [
      {
        num: 1,
        input: 'x = 121',
        trace: [
          '121 → rev=1 → rev=12 → rev=121',
          '121 == 121 ✓'
        ],
        output: "true"
      },
      {
        num: 2,
        input: 'x = -121',
        trace: [
          'Negative number → immediately false',
          '(sign breaks palindrome: -121 ≠ 121- )'
        ],
        output: "false"
      },
      {
        num: 3,
        input: 'x = 10',
        trace: [
          '10 → digit=0, rev=0, x=1',
          '1 → digit=1, rev=1, x=0',
          '1 != 0 (10 vs 01) → false'
        ],
        output: "false"
      },
      {
        num: 4,
        input: 'x = 1221',
        trace: [
          '1221 → digit=1, rev=1, x=122',
          '122 → digit=2, rev=12, x=12',
          '12 → digit=2, rev=122, x=1',
          '1 == 122/10=12? No, but full reverse=1221 ✓'
        ],
        output: "true"
      }
    ]
  },
  output: "true",
  code: {
    java: `class Solution {
  public boolean isPalindrome(int x) {
      if (x < 0) return false;
      if (x == 0) return true;
      
      int original = x;
      int reversed = 0;
      
      while (x > 0) {
          int digit = x % 10;
          reversed = reversed * 10 + digit;
          x /= 10;
      }
      
      return original == reversed;
  }
}`,
    python: `class Solution:
  def isPalindrome(self, x: int) -> bool:
      if x < 0:
          return False
      
      original, reversed_num = x, 0
      
      while x > 0:
          digit = x % 10
          reversed_num = reversed_num * 10 + digit
          x //= 10
      
      return original == reversed_num`,
    cpp: `class Solution {
public:
    bool isPalindrome(int x) {
        if (x < 0) return false;
        
        int original = x;
        int reversed = 0;
        
        while (x > 0) {
            int digit = x % 10;
            reversed = reversed * 10 + digit;
            x /= 10;
        }
        
        return original == reversed;
    }
};`
  }
},{
  id: 9,
  title: "Regular Expression Matching",
  difficulty: "hard",
  level: "Hard",
  companies: [
    "Adobe",
    "Airbnb",
    "Alibaba",
    "Amazon",
    "Apple",
    "Bloomberg",
    "ByteDance",
    "Coursera",
    "Cruise Automation",
    "eBay",
    "Facebook",
    "Google",
    "Houzz",
    "Lyft",
    "Microsoft",
    "Oracle",
    "Palantir Technologies",
    "Pocket Gems",
    "Twitter",
    "Uber",
    "VMware",
    "Zulily"
  ],
  image: sum1,
  description: "Implement regular expression matching with support for '.' and '*'. '.' matches any single character. '*' matches zero or more of the preceding element. Must match entire input string.",
  explanation: {
    approach: "Dynamic Programming (2D DP Table)",
    timeComplexity: "O(mn)",
    spaceComplexity: "O(mn)",
    steps: [
      "1. Create dp[m+1][n+1] boolean table where dp[i][j] = s[0..i) matches p[0..j)",
      "2. Base cases:",
      "   - dp[0][0] = true (empty matches empty)",
      "   - dp[i][0] = false (non-empty can't match empty pattern)",
      "   - dp[0][j] = true if p[j-1] is '*' with valid preceding char",
      "3. For each position (i,j):",
      "   - If p[j-1] matches s[i-1] OR p[j-1]=='.': check dp[i-1][j-1]",
      "   - If p[j-1]=='*': check 0 occurrences (dp[i][j-2]) OR 1+ occurrences (dp[i-1][j])",
      "4. Return dp[m][n]"
    ],
    example: {
      input: 's = "aa", p = "a*"',
      trace: [
        'dp[0][0]=true',
        'p[1]="*" with "a" → dp[0][2]=true (0 "a"s match empty)',
        'dp[1][2]: s[0]="a" matches "a*", take 1+ → dp[0][2]=true',
        'dp[2][2]: s[1]="a" matches "a*", take 1+ → dp[1][2]=true ✓'
      ],
      output: "true"
    },
    example: [
      {
        num: 1,
        input: 's = "aa", p = "a"',
        trace: [
          'dp[2][1]: s[1]="a" vs p[0]="a"',
          'Length mismatch: 2 chars vs 1 char pattern → false'
        ],
        output: "false"
      },
      {
        num: 2,
        input: 's = "aa", p = "a*"',
        trace: [
          '"a*" matches 0,1,2 "a"s → perfectly matches "aa"',
          'dp[2][2] = true'
        ],
        output: "true"
      },
      {
        num: 3,
        input: 's = "ab", p = ".*"',
        trace: [
          '.* = zero or more of any char',
          'Matches any string including "ab" ✓'
        ],
        output: "true"
      },
      {
        num: 4,
        input: 's = "aab", p = "c*a*b"',
        trace: [
          'c* = 0 "c"s → ""',
          'a* = 2 "a"s → "aa"',
          'b = 1 "b" → "b"',
          '"" + "aa" + "b" = "aab" ✓'
        ],
        output: "true"
      },
      {
        num: 5,
        input: 's = "mississippi", p = "mis*is*p*."',
        trace: [
          'Pattern requires: m,i,s*,i,s,p*,.',
          '"mississippi" structure doesn\'t match required sequence',
          'Final dp[m][n] = false'
        ],
        output: "false"
      },
      {
        num: 6,
        input: 's = "aaa", p = "ab*a*c*a*"',
        trace: [
          'ab*a*c*a* can match: a,b*,a*,c,a*',
          'b* = 0 "b"s, a*=3 "a"s → matches "aaa" ✓'
        ],
        output: "true"
      }
    ]
  },
  output: "false",
  code: {
    java: `class Solution {
    public boolean isMatch(String s, String p) {
        int m = s.length(), n = p.length();
        boolean[][] dp = new boolean[m+1][n+1];
        dp[0][0] = true;
        
        // Handle empty string matching pattern with '*'
        for (int j = 1; j <= n; j++) {
            if (p.charAt(j-1) == '*') {
                dp[0][j] = j >= 2 && dp[0][j-2];
            }
        }
        
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (p.charAt(j-1) == '*') {
                    dp[i][j] = dp[i][j-2] || 
                              (matches(s.charAt(i-1), p.charAt(j-2)) && dp[i-1][j]);
                } else {
                    dp[i][j] = matches(s.charAt(i-1), p.charAt(j-1)) && dp[i-1][j-1];
                }
            }
        }
        return dp[m][n];
    }
    
    private boolean matches(char s, char p) {
        return p == '.' || s == p;
    }
}`,
    python: `class Solution:
    def isMatch(self, s: str, p: str) -> bool:
        m, n = len(s), len(p)
        dp = [[False] * (n + 1) for _ in range(m + 1)]
        dp[0][0] = True
        
        for j in range(2, n + 1):
            if p[j-1] == '*':
                dp[0][j] = dp[0][j-2]
        
        for i in range(1, m + 1):
            for j in range(1, n + 1):
                if p[j-1] == '*':
                    dp[i][j] = dp[i][j-2] or \
                              (self.matches(s[i-1], p[j-2]) and dp[i-1][j])
                else:
                    dp[i][j] = self.matches(s[i-1], p[j-1]) and dp[i-1][j-1]
        return dp[m][n]
    
    def matches(self, s_char, p_char):
        return p_char == '.' or s_char == p_char`,
    cpp: `class Solution {
public:
    bool isMatch(string s, string p) {
        int m = s.size(), n = p.size();
        vector<vector<bool>> dp(m+1, vector<bool>(n+1, false));
        dp[0][0] = true;
        
        for (int j = 1; j <= n; ++j) {
            if (p[j-1] == '*') {
                dp[0][j] = j >= 2 && dp[0][j-2];
            }
        }
        
        for (int i = 1; i <= m; ++i) {
            for (int j = 1; j <= n; ++j) {
                if (p[j-1] == '*') {
                    dp[i][j] = dp[i][j-2] || 
                              (matches(s[i-1], p[j-2]) && dp[i-1][j]);
                } else {
                    dp[i][j] = matches(s[i-1], p[j-1]) && dp[i-1][j-1];
                }
            }
        }
        return dp[m][n];
    }
    
private:
    bool matches(char s, char p) {
        return p == '.' || s == p;
    }
};`
  }
},{
  id: 10,
  title: "Integer to Roman",
  difficulty: "medium",
  level: "Medium",
  companies: [
    "Adobe",
    "Amazon",
    "Apple",
    "BlackRock",
    "Bloomberg",
    "Evernote",
    "Facebook",
    "Google",
    "LinkedIn",
    "Microsoft",
    "Opendoor",
    "Oracle",
    "Salesforce",
    "SAP",
    "Twitter",
    "Uber",
    "Yahoo"
  ],
  image: sum1,
  description: "Convert integer (1-3999) to Roman numeral using subtractive notation (IV=4, IX=9, etc.).",
  explanation: {
    approach: "Greedy Value Matching",
    timeComplexity: "O(1)",
    spaceComplexity: "O(1)",
    steps: [
      "1. Define all Roman numeral mappings from largest to smallest:",
      "   - 1000=M, 900=CM, 500=D, 400=CD, 100=C, 90=XC, 50=L, 40=XL, 10=X, 9=IX, 5=V, 4=IV, 1=I",
      "2. For each value from largest to smallest:",
      "   - While num >= current value, append symbol and subtract value",
      "3. Return final concatenated string",
      "4. Greedy works because Roman numerals are standardized"
    ],
    example: {
      input: 'num = 58',
      trace: [
        '58 >= 50(L) → "L", num=8',
        '8 >= 5(V) → "LV", num=3',
        '3 >= 1(I) → "LVI", num=2',
        '2 >= 1(I) → "LVII", num=1',
        '1 >= 1(I) → "LVIII", num=0'
      ],
      output: '"LVIII"'
    },
    example: [
      {
        num: 1,
        input: 'num = 3',
        trace: [
          '3 >= 1(I) → "I", num=2',
          '2 >= 1(I) → "II", num=1',
          '1 >= 1(I) → "III", num=0'
        ],
        output: '"III"'
      },
      {
        num: 2,
        input: 'num = 4',
        trace: [
          '4 >= 4(IV) → "IV", num=0'
        ],
        output: '"IV"'
      },
      {
        num: 3,
        input: 'num = 9',
        trace: [
          '9 >= 9(IX) → "IX", num=0'
        ],
        output: '"IX"'
      },
      {
        num: 4,
        input: 'num = 58',
        trace: [
          '58 → 50(L) → "L", 8',
          '8 → 5(V) → "LV", 3',
          '3 → 1(I)x3 → "LVIII"'
        ],
        output: '"LVIII"'
      },
      {
        num: 5,
        input: 'num = 1994',
        trace: [
          '1994 → 1000(M) → "M", 994',
          '994 → 900(CM) → "MCM", 94',
          '94 → 90(XC) → "MCMXC", 4',
          '4 → 4(IV) → "MCMXCIV"'
        ],
        output: '"MCMXCIV"'
      },
      {
        num: 6,
        input: 'num = 40',
        trace: [
          '40 >= 40(XL) → "XL", num=0'
        ],
        output: '"XL"'
      }
    ]
  },
  output: '"III"',
  code: {
    java: `class Solution {
    public String intToRoman(int num) {
        int[] values = {1000,900,500,400,100,90,50,40,10,9,5,4,1};
        String[] symbols = {"M","CM","D","CD","C","XC","L","XL","X","IX","V","IV","I"};
        
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < values.length; i++) {
            while (num >= values[i]) {
                sb.append(symbols[i]);
                num -= values[i];
            }
        }
        return sb.toString();
    }
}`,
    python: `class Solution:
    def intToRoman(self, num: int) -> str:
        values = [1000,900,500,400,100,90,50,40,10,9,5,4,1]
        symbols = ["M","CM","D","CD","C","XC","L","XL","X","IX","V","IV","I"]
        
        result = ""
        for i in range(len(values)):
            while num >= values[i]:
                result += symbols[i]
                num -= values[i]
        return result`,
    cpp: `class Solution {
public:
    string intToRoman(int num) {
        vector<pair<int, string>> roman = {
            {1000, "M"}, {900, "CM"}, {500, "D"}, {400, "CD"},
            {100, "C"}, {90, "XC"}, {50, "L"}, {40, "XL"},
            {10, "X"}, {9, "IX"}, {5, "V"}, {4, "IV"}, {1, "I"}
        };
        
        string result;
        for (auto& p : roman) {
            while (num >= p.first) {
                result += p.second;
                num -= p.first;
            }
        }
        return result;
    }
};`
  }
},{
  id: 11,
  title: "Roman to Integer",
  difficulty: "easy",
  level: "Easy",
  companies: [
    "Adobe",
    "Amazon",
    "Bloomberg",
    "Facebook",
    "Goldman Sachs",
    "Google",
    "LinkedIn",
    "Microsoft",
    "Oracle",
    "Qualtrics",
    "Uber",
    "Yahoo",
    "Zillow"
  ],
  image: sum1,
  description: "Convert Roman numeral (1-3999) to integer, handling subtractive notation (IV=4, IX=9, etc.).",
  explanation: {
    approach: "Single Pass with Subtractive Check",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    steps: [
      "1. Create mapping: I=1, V=5, X=10, L=50, C=100, D=500, M=1000",
      "2. Initialize result = 0",
      "3. Iterate i from 0 to s.length-2:",
      "   - If s[i] < s[i+1]: subtract s[i] value (IV, IX, etc.)",
      "   - Else: add s[i] value",
      "4. Add last character value",
      "5. Return total result"
    ],
    example: {
      input: 's = "LVIII"',
      trace: [
        'L=50 >= V=5 → +50',
        'V=5 >= I=1 → +5',
        'I=1 == I=1 → +1',
        'I=1 == I=1 → +1',
        'Last I=1 → +1',
        'Total: 50+5+1+1+1 = 58'
      ],
      output: "58"
    },
    example: [
      {
        num: 1,
        input: 's = "III"',
        trace: [
          'I=1 == I=1 → +1',
          'I=1 → +1',
          'Last I=1 → +1',
          'Total: 3'
        ],
        output: "3"
      },
      {
        num: 2,
        input: 's = "IV"',
        trace: [
          'I=1 < V=5 → -(1) + 5 = +4',
          'Total: 4'
        ],
        output: "4"
      },
      {
        num: 3,
        input: 's = "IX"',
        trace: [
          'I=1 < X=10 → -(1) + 10 = +9',
          'Total: 9'
        ],
        output: "9"
      },
      {
        num: 4,
        input: 's = "LVIII"',
        trace: [
          'L=50 → +50',
          'V=5 → +5',
          'I=1 → +1 (x3)',
          'Last I → +1',
          'Total: 58'
        ],
        output: "58"
      },
      {
        num: 5,
        input: 's = "MCMXCIV"',
        trace: [
          'M=1000 → +1000',
          'C=100 < M=1000 → -(100)+1000 = +900',
          'X=10 < C=100 → -(10)+100 = +90',
          'I=1 < V=5 → -(1)+5 = +4',
          'Total: 1000+900+90+4 = 1994'
        ],
        output: "1994"
      },
      {
        num: 6,
        input: 's = "XL"',
        trace: [
          'X=10 < L=50 → -(10)+50 = +40',
          'Total: 40'
        ],
        output: "40"
      }
    ]
  },
  output: "3",
  code: {
    java: `class Solution {
    public int romanToInt(String s) {
        Map<Character, Integer> map = new HashMap<>();
        map.put('I', 1); map.put('V', 5); map.put('X', 10); map.put('L', 50);
        map.put('C', 100); map.put('D', 500); map.put('M', 1000);
        
        int result = 0;
        for (int i = 0; i < s.length(); i++) {
            if (i + 1 < s.length() && map.get(s.charAt(i)) < map.get(s.charAt(i + 1))) {
                result -= map.get(s.charAt(i));
            } else {
                result += map.get(s.charAt(i));
            }
        }
        return result;
    }
}`,
    python: `class Solution:
    def romanToInt(self, s: str) -> int:
        roman = {'I':1,'V':5,'X':10,'L':50,'C':100,'D':500,'M':1000}
        result = 0
        
        for i in range(len(s)):
            if i + 1 < len(s) and roman[s[i]] < roman[s[i + 1]]:
                result -= roman[s[i]]
            else:
                result += roman[s[i]]
        
        return result`,
    cpp: `class Solution {
public:
    int romanToInt(string s) {
        unordered_map<char, int> m = {
            {'I',1},{'V',5},{'X',10},{'L',50},
            {'C',100},{'D',500},{'M',1000}
        };
        
        int ans = 0;
        for (int i = 0; i < s.size(); ++i) {
            if (i + 1 < s.size() && m[s[i]] < m[s[i + 1]]) {
                ans -= m[s[i]];
            } else {
                ans += m[s[i]];
            }
        }
        return ans;
    }
};`
  }
}
,{
  id: 12,
  title: "Longest Common Prefix",
  difficulty: "easy",
  level: "Easy",
  companies: [
    "Adobe",
    "Alibaba",
    "Amazon",
    "Apple",
    "Bloomberg",
    "Cisco",
    "Citrix",
    "Facebook",
    "Google",
    "IBM",
    "IXL",
    "Microsoft",
    "Oracle",
    "Pinterest",
    "Quora",
    "Snapchat",
    "Splunk",
    "Twilio",
    "Twitter",
    "Visa",
    "Yahoo",
    "Yelp"
  ],
  image: sum1,
  description: "Find the longest common prefix string amongst an array of strings. Return empty string \"\" if no common prefix.",
  explanation: {
    approach: "Character-by-Character Comparison",
    timeComplexity: "O(S) where S = total characters in all strings",
    spaceComplexity: "O(1)",
    steps: [
      "1. If array empty, return \"\"",
      "2. Initialize prefix length = length of first string",
      "3. For each character position i from 0 to prefix length:",
      "   - For each string j in array:",
      "     - If strs[j][i] differs from strs[0][i], update prefix length to i",
      "4. Return substring of first string from 0 to prefix length",
      "5. Early termination when mismatch found"
    ],
    example: {
      input: 'strs = ["flower","flow","flight"]',
      trace: [
        'i=0: f=f=f ✓',
        'i=1: l=l=l ✓',
        'i=2: o=o=i ✗ → prefix length=2',
        'Result: "fl"'
      ],
      output: '"fl"'
    },
    example: [
      {
        num: 1,
        input: 'strs = ["flower","flow","flight"]',
        trace: [
          'Pos 0: f=f=f ✓',
          'Pos 1: l=l=l ✓',
          'Pos 2: o=o≠i ✗',
          'Prefix: "fl"'
        ],
        output: '"fl"'
      },
      {
        num: 2,
        input: 'strs = ["dog","racecar","car"]',
        trace: [
          'Pos 0: d≠r≠c ✗',
          'Prefix length=0',
          'Result: ""'
        ],
        output: '""'
      },
      {
        num: 3,
        input: 'strs = ["interspecies","interstellar","interstate"]',
        trace: [
          'Pos 0-3: i=n=t=e=r ✓',
          'Pos 4: s≠s≠s ✗ (all "s" but different lengths)',
          'Prefix: "inters"'
        ],
        output: '"inters"'
      },
      {
        num: 4,
        input: 'strs = ["abc"]',
        trace: [
          'Single string → entire string is prefix',
          'Result: "abc"'
        ],
        output: '"abc"'
      }
    ]
  },
  output: '"fl"',
  code: {
    java: `class Solution {
    public String longestCommonPrefix(String[] strs) {
        if (strs.length == 0) return "";
        
        String prefix = strs[0];
        for (int i = 1; i < strs.length; i++) {
            while (strs[i].indexOf(prefix) != 0) {
                prefix = prefix.substring(0, prefix.length() - 1);
                if (prefix.isEmpty()) return "";
            }
        }
        return prefix;
    }
}`,
    python: `class Solution:
    def longestCommonPrefix(self, strs: List[str]) -> str:
        if not strs:
            return ""
        
        prefix = strs[0]
        for s in strs[1:]:
            while not s.startswith(prefix):
                prefix = prefix[:-1]
                if not prefix:
                    return ""
        return prefix`,
    cpp: `class Solution {
public:
    string longestCommonPrefix(vector<string>& strs) {
        if (strs.empty()) return "";
        
        string prefix = strs[0];
        for (int i = 1; i < strs.size(); i++) {
            while (strs[i].find(prefix) != 0) {
                prefix = prefix.substr(0, prefix.size() - 1);
                if (prefix.empty()) return "";
            }
        }
        return prefix;
    }
};`
  }
},{
  "id": 13,
  "title": "3Sum",
  "difficulty": "medium",
  "level": "Medium",
  "companies": [
    "Adobe",
    "Akuna Capital",
    "Alibaba",
    "Amazon",
    "Apple",
    "Baidu",
    "Bloomberg",
    "ByteDance",
    "Cisco",
    "Citadel",
    "Coursera",
    "DoorDash",
    "eBay",
    "Expedia",
    "Facebook",
    "Goldman Sachs",
    "Google",
    "Groupon",
    "IBM",
    "Mathworks",
    "Microsoft",
    "Oracle",
    "Paypal",
    "Postmates",
    "Qualtrics",
    "Quora",
    "Salesforce",
    "Snapchat",
    "Splunk",
    "Square",
    "Tencent",
    "Uber",
    "Visa",
    "Walmart Labs",
    "Works Applications",
    "Yahoo",
    "Yandex"
  ],
  "image": "sum1",
  "description": "Given an array nums of n integers, find all unique triplets in the array which gives the sum of zero.",
  "explanation": {
    "approach": "Sort + Two Pointers",
    "timeComplexity": "O(n²)",
    "spaceComplexity": "O(1)",
    "steps": [
      "1. Sort array to enable two pointers",
      "2. For each i from 0 to n-3, skip duplicates",
      "3. Initialize left = i+1, right = n-1",
      "4. While left < right, adjust pointers based on sum",
      "5. Add unique triplets summing to zero"
    ],
    "example": {
      "input": 'nums = [-1, 0, 1, 2, -1, -4]',
      "trace": [
        'Sorted: [-4,-1,-1,0,1,2]',
        'i=1: [-1,-1,2] ✓',
        'i=2: [-1,0,1] ✓',
        'Result: [[-1,-1,2],[-1,0,1]]'
      ],
      "output": '[[-1,-1,2],[-1,0,1]]'
    },
    "example": [
      {
        "num": 1,
        "input": 'nums = [-1, 0, 1, 2, -1, -4]',
        "trace": [
          '[-1,-1,2]',
          '[-1,0,1]'
        ],
        "output": '[[-1,-1,2],[-1,0,1]]'
      },
      {
        "num": 2,
        "input": 'nums = [0,1,1]',
        "trace": [
          'No triplets sum to 0'
        ],
        "output": '[]'
      },
      {
        "num": 3,
        "input": 'nums = [0,0,0]',
        "trace": [
          '[0,0,0]'
        ],
        "output": '[[0,0,0]]'
      }
    ]
  },
  "output": '[[-1,-1,2],[-1,0,1]]',
  "code": {
    "java": `class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> result = new ArrayList<>();
        
        for (int i = 0; i < nums.length - 2; i++) {
            if (i > 0 && nums[i] == nums[i-1]) continue;
            int left = i + 1, right = nums.length - 1;
            
            while (left < right) {
                int sum = nums[i] + nums[left] + nums[right];
                if (sum == 0) {
                    result.add(Arrays.asList(nums[i], nums[left], nums[right]));
                    while (left < right && nums[left] == nums[left + 1]) left++;
                    while (left < right && nums[right] == nums[right - 1]) right--;
                    left++; right--;
                } else if (sum < 0) left++;
                else right--;
            }
        }
        return result;
    }
}`,
    "python": `class Solution:
    def threeSum(self, nums: List[int]) -> List[List[int]]:
        nums.sort()
        result = []
        
        for i in range(len(nums) - 2):
            if i > 0 and nums[i] == nums[i-1]:
                continue
            left, right = i + 1, len(nums) - 1
            
            while left < right:
                total = nums[i] + nums[left] + nums[right]
                if total == 0:
                    result.append([nums[i], nums[left], nums[right]])
                    while left < right and nums[left] == nums[left + 1]:
                        left += 1
                    while left < right and nums[right] == nums[right - 1]:
                        right -= 1
                    left += 1
                    right -= 1
                elif total < 0:
                    left += 1
                else:
                    right -= 1
        return result`,
    "cpp": `class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        sort(nums.begin(), nums.end());
        vector<vector<int>> result;
        
        for (int i = 0; i < (int)nums.size() - 2; i++) {
            if (i > 0 && nums[i] == nums[i-1]) continue;
            int left = i + 1, right = nums.size() - 1;
            
            while (left < right) {
                int sum = nums[i] + nums[left] + nums[right];
                if (sum == 0) {
                    result.push_back({nums[i], nums[left], nums[right]});
                    while (left < right && nums[left] == nums[left+1]) left++;
                    while (left < right && nums[right] == nums[right-1]) right--;
                    left++; right--;
                } else if (sum < 0) left++;
                else right--;
            }
        }
        return result;
    }
};`
  }
},
{
  "id": 14,
  "title": "3Sum Closest",
  "difficulty": "medium",
  "level": "Medium",
  "companies": [
    "Adobe",
    "Amazon",
    "Apple",
    "Bloomberg",
    "Facebook",
    "Goldman Sachs",
    "Google",
    "Microsoft",
    "Uber",
    "Yandex"
  ],
  "image": "sum1",
  "description": "Given an array nums of n integers and an integer target, find three integers in nums such that the sum is closest to target. Return the sum of the three integers.",
  "explanation": {
    "approach": "Sort + Two Pointers + Track Closest Sum",
    "timeComplexity": "O(n²)",
    "spaceComplexity": "O(1)",
    "steps": [
      "1. Sort array to enable two pointers",
      "2. Initialize closestSum = nums[0]+nums[1]+nums[2]",
      "3. For each i from 0 to n-3:",
      "   - left = i+1, right = n-1",
      "   - While left < right:",
      "     - sum = nums[i] + nums[left] + nums[right]",
      "     - If |sum-target| < |closestSum-target|, update closestSum",
      "     - If sum == target, return immediately",
      "     - If sum < target: left++, else right--"
    ],
    "example": {
      "input": 'nums = [-1, 2, 1, -4], target = 1',
      "trace": [
        'Sorted: [-4,-1,1,2]',
        'i=0 (-4): left=1, right=3 → sum=-1, |diff|=2 → closest=-1',
        'i=1 (-1): left=2, right=3 → sum=2, |diff|=1 → closest=2 ✓',
        'Result: 2'
      ],
      "output": '2'
    },
    "example": [
      {
        "num": 1,
        "input": 'nums = [-1, 2, 1, -4], target = 1',
        "trace": [
          'Sorted: [-4,-1,1,2]',
          'i=1: [-1,1,2] → sum=2, closest to 1 ✓',
          'Result: 2'
        ],
        "output": '2'
      },
      {
        "num": 2,
        "input": 'nums = [0, 0, 0], target = 1',
        "trace": [
          'Sorted: [0,0,0]',
          'i=0: [0,0,0] → sum=0, |diff|=1 → closest=0',
          'Result: 0'
        ],
        "output": '0'
      },
      {
        "num": 3,
        "input": 'nums = [-1000, 1000, 1000], target = 0',
        "trace": [
          'Sorted: [-1000,1000,1000]',
          'i=0: [-1000,1000,1000] → sum=2000, |diff|=2000',
          'Result: 2000'
        ],
        "output": '2000'
      }
    ]
  },
  "output": '2',
  "code": {
    "java": `class Solution {
    public int threeSumClosest(int[] nums, int target) {
        Arrays.sort(nums);
        int closest = nums[0] + nums[1] + nums[2];
        
        for (int i = 0; i < nums.length - 2; i++) {
            int left = i + 1, right = nums.length - 1;
            while (left < right) {
                int sum = nums[i] + nums[left] + nums[right];
                if (Math.abs(sum - target) < Math.abs(closest - target))
                    closest = sum;
                if (sum == target) return sum;
                if (sum < target) left++;
                else right--;
            }
        }
        return closest;
    }
}`,
    "python": `class Solution:
    def threeSumClosest(self, nums: List[int], target: int) -> int:
        nums.sort()
        closest = sum(nums[:3])
        
        for i in range(len(nums) - 2):
            left, right = i + 1, len(nums) - 1
            while left < right:
                total = nums[i] + nums[left] + nums[right]
                if abs(total - target) < abs(closest - target):
                    closest = total
                if total == target:
                    return total
                if total < target:
                    left += 1
                else:
                    right -= 1
        return closest`,
    "cpp": `class Solution {
public:
    int threeSumClosest(vector<int>& nums, int target) {
        sort(nums.begin(), nums.end());
        int closest = nums[0] + nums[1] + nums[2];
        
        for (int i = 0; i < nums.size() - 2; i++) {
            int left = i + 1, right = nums.size() - 1;
            while (left < right) {
                int sum = nums[i] + nums[left] + nums[right];
                if (abs(sum - target) < abs(closest - target))
                    closest = sum;
                if (sum == target) return sum;
                if (sum < target) left++;
                else right--;
            }
        }
        return closest;
    }
};`
  }
},{
  "id": 15,
  "title": "4Sum",
  "difficulty": "medium",
  "level": "Medium",
  "companies": [
    "Adobe",
    "Amazon",
    "Apple",
    "Bloomberg",
    "Facebook",
    "Google",
    "Microsoft",
    "Yahoo"
  ],
  "image": "sum1",
  "description": "Given an array nums of n integers and an integer target, find all unique quadruplets in the array which gives the sum of target.",
  "explanation": {
    "approach": "Sort + Two Pairs of Two Pointers",
    "timeComplexity": "O(n³)",
    "spaceComplexity": "O(1)",
    "steps": [
      "1. Sort array to enable two pointers",
      "2. For each i from 0 to n-4, skip duplicates if nums[i] == nums[i-1]",
      "3. For each j from i+1 to n-3, skip duplicates if nums[j] == nums[j-1]",
      "4. Initialize left = j+1, right = n-1",
      "5. While left < right, apply 3Sum logic for remaining pair",
      "6. Add unique quadruplets summing to target"
    ],
    "example": {
      "input": 'nums = [1, 0, -1, 0, -2, 2], target = 0',
      "trace": [
        'Sorted: [-2,-1,0,0,1,2]',
        'i=0 (-2), j=1 (-1): left=2, right=5 → sum=0 ✓ [-2,-1,1,2]',
        'i=0 (-2), j=2 (0): left=3, right=5 → sum=0 ✓ [-2,0,0,2]',
        'i=1 (-1), j=2 (0): left=3, right=5 → sum=0 ✓ [-1,0,0,1]',
        'Result: [[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]'
      ],
      "output": '[[-1,0,0,1],[-2,-1,1,2],[-2,0,0,2]]'
    },
    "example": [
      {
        "num": 1,
        "input": 'nums = [1, 0, -1, 0, -2, 2], target = 0',
        "trace": [
          'Sorted: [-2,-1,0,0,1,2]',
          '[-2,-1,1,2] ✓',
          '[-2,0,0,2] ✓',
          '[-1,0,0,1] ✓'
        ],
        "output": '[[-1,0,0,1],[-2,-1,1,2],[-2,0,0,2]]'
      },
      {
        "num": 2,
        "input": 'nums = [2,2,2,2,2], target = 8',
        "trace": [
          'Sorted: [2,2,2,2,2]',
          '[2,2,2,2] ✓ sum=8'
        ],
        "output": '[[2,2,2,2]]'
      },
      {
        "num": 3,
        "input": 'nums = [1,2,3,4], target = 10',
        "trace": [
          'Sorted: [1,2,3,4]',
          'No quadruplets sum to 10'
        ],
        "output": '[]'
      }
    ]
  },
  "output": '[[-1,0,0,1],[-2,-1,1,2],[-2,0,0,2]]',
  "code": {
    "java": `class Solution {
    public List<List<Integer>> fourSum(int[] nums, int target) {
        Arrays.sort(nums);
        List<List<Integer>> result = new ArrayList<>();
        
        for (int i = 0; i < nums.length - 3; i++) {
            if (i > 0 && nums[i] == nums[i-1]) continue;
            
            for (int j = i + 1; j < nums.length - 2; j++) {
                if (j > i + 1 && nums[j] == nums[j-1]) continue;
                int left = j + 1, right = nums.length - 1;
                
                while (left < right) {
                    int sum = nums[i] + nums[j] + nums[left] + nums[right];
                    if (sum == target) {
                        result.add(Arrays.asList(nums[i], nums[j], nums[left], nums[right]));
                        while (left < right && nums[left] == nums[left + 1]) left++;
                        while (left < right && nums[right] == nums[right - 1]) right--;
                        left++; right--;
                    } else if (sum < target) left++;
                    else right--;
                }
            }
        }
        return result;
    }
}`,
    "python": `class Solution:
    def fourSum(self, nums: List[int], target: int) -> List[List[int]]:
        nums.sort()
        result = []
        
        for i in range(len(nums) - 3):
            if i > 0 and nums[i] == nums[i-1]:
                continue
            
            for j in range(i + 1, len(nums) - 2):
                if j > i + 1 and nums[j] == nums[j-1]:
                    continue
                left, right = j + 1, len(nums) - 1
                
                while left < right:
                    total = nums[i] + nums[j] + nums[left] + nums[right]
                    if total == target:
                        result.append([nums[i], nums[j], nums[left], nums[right]])
                        while left < right and nums[left] == nums[left + 1]:
                            left += 1
                        while left < right and nums[right] == nums[right - 1]:
                            right -= 1
                        left += 1
                        right -= 1
                    elif total < target:
                        left += 1
                    else:
                        right -= 1
        return result`,
    "cpp": `class Solution {
public:
    vector<vector<int>> fourSum(vector<int>& nums, int target) {
        sort(nums.begin(), nums.end());
        vector<vector<int>> result;
        
        for (int i = 0; i < nums.size() - 3; i++) {
            if (i > 0 && nums[i] == nums[i-1]) continue;
            
            for (int j = i + 1; j < nums.size() - 2; j++) {
                if (j > i + 1 && nums[j] == nums[j-1]) continue;
                int left = j + 1, right = nums.size() - 1;
                
                while (left < right) {
                    int sum = nums[i] + nums[j] + nums[left] + nums[right];
                    if (sum == target) {
                        result.push_back({nums[i], nums[j], nums[left], nums[right]});
                        while (left < right && nums[left] == nums[left + 1]) left++;
                        while (left < right && nums[right] == nums[right - 1]) right--;
                        left++; right--;
                    } else if (sum < target) left++;
                    else right--;
                }
            }
        }
        return result;
    }
};`
  }
}
,{
  "id": 16,
  "title": "Remove Nth Node From End of List",
  "difficulty": "medium",
  "level": "Medium",
  "companies": [
    "Adobe",
    "Amazon",
    "Apple",
    "Bloomberg",
    "Cisco",
    "Facebook",
    "Goldman Sachs",
    "Google",
    "Microsoft",
    "Oracle",
    "Yandex"
  ],
  "image": "sum1",
  "description": "Given the head of a linked list, remove the nth node from the end of the list and return its head.",
  "explanation": {
    "approach": "Two Pointers (Fast & Slow with Gap n+1)",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "steps": [
      "1. Create dummy node pointing to head (handles head removal)",
      "2. Initialize fast = slow = dummy",
      "3. Move fast n+1 steps ahead to create gap",
      "4. Move both pointers together until fast reaches end",
      "5. slow.next = slow.next.next (skip nth node from end)",
      "6. Return dummy.next as new head"
    ],
    "example": {
      "input": '1->2->3->4->5, n = 2',
      "trace": [
        'dummy->1->2->3->4->5',
        'fast moves 3 steps: dummy->1->2',
        'Both move: slow->2, fast->4',
        'Both move: slow->3, fast->5',
        'slow.next = 4 (skip 3)',
        'Result: 1->2->4->5'
      ],
      "output": '1->2->4->5'
    },
    "example": [
      {
        "num": 1,
        "input": '1->2->3->4->5, n = 2',
        "trace": [
          'fast moves 3 steps ahead',
          'slow reaches node before target (node 3)',
          'slow.next = 4, skip node 3',
          'Result: 1->2->4->5'
        ],
        "output": '1->2->4->5'
      },
      {
        "num": 2,
        "input": '1, n = 1',
        "trace": [
          'dummy->1',
          'fast moves 2 steps: reaches null',
          'slow at dummy',
          'dummy.next = null (remove head)',
          'Result: null'
        ],
        "output": 'null'
      },
      {
        "num": 3,
        "input": '1->2, n = 1',
        "trace": [
          'dummy->1->2',
          'fast moves 2 steps: dummy->1',
          'Both move: slow->1, fast->2',
          'slow.next = null (remove 2)',
          'Result: 1'
        ],
        "output": '1'
      }
    ]
  },
  "output": '1->2->4->5',
  "code": {
    "java": `class Solution {
    public ListNode removeNthFromEnd(ListNode head, int n) {
        ListNode dummy = new ListNode(0);
        dummy.next = head;
        ListNode fast = dummy;
        ListNode slow = dummy;
        
        // Move fast n+1 steps ahead
        for (int i = 0; i <= n; i++) {
            fast = fast.next;
        }
        
        // Move both until fast reaches end
        while (fast != null) {
            fast = fast.next;
            slow = slow.next;
        }
        
        // Skip nth node
        slow.next = slow.next.next;
        return dummy.next;
    }
}`,
    "python": `class Solution:
    def removeNthFromEnd(self, head: Optional[ListNode], n: int) -> Optional[ListNode]:
        dummy = ListNode(0, head)
        fast = slow = dummy
        
        # Move fast n+1 steps ahead
        for _ in range(n + 1):
            fast = fast.next
        
        # Move both until fast reaches end
        while fast:
            fast = fast.next
            slow = slow.next
        
        # Skip nth node
        slow.next = slow.next.next
        return dummy.next`,
    "cpp": `class Solution {
public:
    ListNode* removeNthFromEnd(ListNode* head, int n) {
        ListNode* dummy = new ListNode(0);
        dummy->next = head;
        ListNode* fast = dummy;
        ListNode* slow = dummy;
        
        // Move fast n+1 steps ahead
        for (int i = 0; i <= n; i++) {
            fast = fast->next;
        }
        
        // Move both until fast reaches end
        while (fast) {
            fast = fast->next;
            slow = slow->next;
        }
        
        // Skip nth node
        slow->next = slow->next->next;
        return dummy->next;
    }
};`
  }
}
,{
  "id": 17,
  "title": "Valid Parentheses",
  "difficulty": "easy",
  "level": "Easy",
  "companies": [
    "Adobe", "Airbnb", "Akuna Capital", "Alibaba", "Amazon", "Apple",
    "Atlassian", "Audible", "Baidu", "Barclays", "Blizzard", "Bloomberg",
    "Cisco", "Citadel", "DoorDash", "eBay", "Epic Systems", "Expedia",
    "Facebook", "GoDaddy", "Goldman Sachs", "Google", "IBM", "Intel",
    "Intuit", "caMorgan", "LinkedIn", "Lyft", "Mathworks", "Microsoft",
    "Oracle", "Paypal", "Postmates", "Riot Games", "Salesforce", "Samsung",
    "SAP", "ServiceNow", "Spotify", "Tencent", "TripleByte", "Twilio",
    "Twitter", "Uber", "Visa", "VMware", "Walmart Labs", "Yahoo",
    "Yandex", "Zenefits", "Zillow"
  ],
  "image": "sum1",
  "description": "Given a string containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
  "explanation": {
    "approach": "Stack Matching",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "steps": [
      "1. Create stack to store opening brackets",
      "2. Create mapping: closing bracket → opening bracket",
      "3. For each character in string:",
      "   - If opening bracket: push to stack",
      "   - If closing bracket:",
      "     - If stack empty or top doesn't match expected opening: return false",
      "     - Pop matching opening bracket",
      "4. Return true if stack empty at end"
    ],
    "example": {
      "input": 's = "()[]{}"',
      "trace": [
        "'(' → stack=['(']",
        "')' → pop '(' ✓ stack=[]",
        "'[' → stack=['[']",
        "']' → pop '[' ✓ stack=[]",
        "'{' → stack=['{']",
        "'}' → pop '{' ✓ stack=[]",
        "Stack empty ✓"
      ],
      "output": 'true'
    },
    "example": [
      {
        "num": 1,
        "input": 's = "()"',
        "trace": [
          "'(' → stack=['(']",
          "')' → pop '(' ✓ stack=[]"
        ],
        "output": 'true'
      },
      {
        "num": 2,
        "input": 's = "()[]{}"',
        "trace": [
          "'(',')' ✓ → stack=[]",
          "'[',']' ✓ → stack=[]",
          "'{','}' ✓ → stack=[]"
        ],
        "output": 'true'
      },
      {
        "num": 3,
        "input": 's = "(]"',
        "trace": [
          "'(' → stack=['(']",
          "']' → expects '(' but got ')' ✗"
        ],
        "output": 'false'
      },
      {
        "num": 4,
        "input": 's = "([)]"',
        "trace": [
          "'(','[' → stack=['(','[']",
          "')' → expects '[' but got '(' ✗"
        ],
        "output": 'false'
      },
      {
        "num": 5,
        "input": 's = "{[]}"',
        "trace": [
          "'{','[',']' → stack=['{']",
          "'}' → pop '{' ✓ stack=[]"
        ],
        "output": 'true'
      }
    ]
  },
  "output": 'true',
  "code": {
    "java": `class Solution {
    public boolean isValid(String s) {
        Stack<Character> stack = new Stack<>();
        Map<Character, Character> map = new HashMap<>();
        map.put(')', '(');
        map.put(']', '[');
        map.put('}', '{');
        
        for (char c : s.toCharArray()) {
            if (map.containsKey(c)) {
                if (stack.isEmpty() || stack.pop() != map.get(c)) {
                    return false;
                }
            } else {
                stack.push(c);
            }
        }
        return stack.isEmpty();
    }
}`,
    "python": `class Solution:
    def isValid(self, s: str) -> bool:
        stack = []
        pairs = {')': '(', ']': '[', '}': '{'}
        
        for char in s:
            if char in pairs:
                if not stack or stack.pop() != pairs[char]:
                    return False
            else:
                stack.append(char)
        return not stack`,
    "cpp": `class Solution {
public:
    bool isValid(string s) {
        stack<char> st;
        unordered_map<char, char> pairs = {{')', '('}, {']', '['}, {'}', '{'}};
        
        for (char c : s) {
            if (pairs.count(c)) {
                if (st.empty() || st.top() != pairs[c]) {
                    return false;
                }
                st.pop();
            } else {
                st.push(c);
            }
        }
        return st.empty();
    }
};`
  }
}
,{
  "id": 18,
  "title": "Merge Two Sorted Lists",
  "difficulty": "easy",
  "level": "Easy",
  "companies": [
    "Adobe", "Airbnb", "Alibaba", "Amazon", "Apple", "Arista Networks",
    "Atlassian", "Bloomberg", "ByteDance", "Cisco", "Facebook", "Google",
    "Huawei", "Indeed", "Intel", "LinkedIn", "Lyft", "Microsoft",
    "Oracle", "Tencent", "Uber", "Visa", "VMware", "Walmart Labs",
    "Yahoo", "Yandex"
  ],
  "image": "sum1",
  "description": "Merge two sorted linked lists and return it as a new list. The new list should be made by splicing together the nodes of the first two lists.",
  "explanation": {
    "approach": "Iterative Dummy Node",
    "timeComplexity": "O(m+n)",
    "spaceComplexity": "O(1)",
    "steps": [
      "1. Create dummy node to simplify head handling",
      "2. Initialize current = dummy, p1 = l1, p2 = l2",
      "3. While p1 and p2 are not null:",
      "   - If p1.val <= p2.val: current.next = p1, p1 = p1.next",
      "   - Else: current.next = p2, p2 = p2.next",
      "   - current = current.next",
      "4. Attach remaining nodes: current.next = p1 or p2",
      "5. Return dummy.next"
    ],
    "example": {
      "input": 'l1 = 1->2->4, l2 = 1->3->4',
      "trace": [
        'dummy -> ?',
        'p1=1, p2=1 → current.next=1(l1), current=1, p1=2',
        'p1=2, p2=1 → current.next=1(l2), current=1(l2), p2=3',
        'p1=2, p2=3 → current.next=2, current=2, p1=4',
        'p1=4, p2=3 → current.next=3, current=3, p2=4',
        'p1=4, p2=4 → current.next=4(l1), current=4(l1), p1=null',
        'p2=4 → current.next=4(l2)',
        'Result: 1->1->2->3->4->4'
      ],
      "output": '1->1->2->3->4->4'
    },
    "example": [
      {
        "num": 1,
        "input": 'l1 = 1->2->4, l2 = 1->3->4',
        "trace": [
          'Merge step-by-step: 1(l1),1(l2),2,3,4(l1),4(l2)',
          'Maintain sorted order throughout'
        ],
        "output": '1->1->2->3->4->4'
      },
      {
        "num": 2,
        "input": 'l1 = [], l2 = []',
        "trace": [
          'Both null → return null immediately'
        ],
        "output": 'null'
      },
      {
        "num": 3,
        "input": 'l1 = [], l2 = 0',
        "trace": [
          'Attach remaining l2: 0'
        ],
        "output": '0'
      }
    ]
  },
  "output": '1->1->2->3->4->4',
  "code": {
    "java": `class Solution {
    public ListNode mergeTwoLists(ListNode l1, ListNode l2) {
        ListNode dummy = new ListNode(0);
        ListNode current = dummy;
        
        while (l1 != null && l2 != null) {
            if (l1.val <= l2.val) {
                current.next = l1;
                l1 = l1.next;
            } else {
                current.next = l2;
                l2 = l2.next;
            }
            current = current.next;
        }
        
        current.next = (l1 != null) ? l1 : l2;
        return dummy.next;
    }
}`,
    "python": `class Solution:
    def mergeTwoLists(self, l1: Optional[ListNode], l2: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(0)
        current = dummy
        
        while l1 and l2:
            if l1.val <= l2.val:
                current.next = l1
                l1 = l1.next
            else:
                current.next = l2
                l2 = l2.next
            current = current.next
        
        current.next = l1 if l1 else l2
        return dummy.next`,
    "cpp": `class Solution {
public:
    ListNode* mergeTwoLists(ListNode* l1, ListNode* l2) {
        ListNode* dummy = new ListNode(0);
        ListNode* current = dummy;
        
        while (l1 && l2) {
            if (l1->val <= l2->val) {
                current->next = l1;
                l1 = l1->next;
            } else {
                current->next = l2;
                l2 = l2->next;
            }
            current = current->next;
        }
        
        current->next = l1 ? l1 : l2;
        return dummy->next;
    }
};`
  }
},{
  "id": 19,
  "title": "Generate Parentheses",
  "difficulty": "medium",
  "level": "Medium",
  "companies": [
    "Adobe", "Alibaba", "Amazon", "Apple", "Bloomberg", "Facebook",
    "Google", "Lyft", "Microsoft", "Nutanix", "Nvidia", "Samsung",
    "SAP", "Snapchat", "Spotify", "Uber", "Walmart Labs",
    "Yahoo", "Yandex", "Yelp", "Zenefits"
  ],
  "image": "sum1",
  "description": "Given n pairs of parentheses, write a function to generate all combinations of well-formed parentheses.",
  "explanation": {
    "approach": "Backtracking with Balance Tracking",
    "timeComplexity": "O(4^n/√n)",
    "spaceComplexity": "O(4^n/√n)",
    "steps": [
      "1. Use backtracking with open and close counters",
      "2. Track current string being built",
      "3. Can add '(' if open count < n",
      "4. Can add ')' if close count < open count",
      "5. When open + close == 2n, add to result",
      "6. Recurse: add '(', recurse, backtrack; add ')', recurse, backtrack"
    ],
    "example": {
      "input": 'n = 3',
      "trace": [
        'Start: open=0, close=0',
        'Add (: open=1 → "(": open=1, close=0',
        'Add (: open=2 → "(( ": open=2, close=0',
        'Add (: open=3 → "(((": open=3, close=0',
        'Add ): close=1 → "((())": open=3, close=1',
        'Continue...',
        'All 5 valid: ((())), (())(), (()()), ()(()), ()()()'
      ],
      "output": '["((()))","(()())","(())()","()(())","()()()"]'
    },
    "example": [
      {
        "num": 1,
        "input": 'n = 3',
        "trace": [
          '"((()))"',
          '"(()())"',
          '"(())()"',
          '"()(() )"',
          '"()()()"'
        ],
        "output": '["((()))","(()())","(())()","()(())","()()()"]'
      },
      {
        "num": 2,
        "input": 'n = 1',
        "trace": [
          '"()"'
        ],
        "output": '["()"]'
      },
      {
        "num": 3,
        "input": 'n = 2',
        "trace": [
          '"(())"',
          '"()()"'
        ],
        "output": '["(())","()()"]'
      }
    ]
  },
  "output": '["((()))","(()())","(())()","()(())","()()()"]',
  "code": {
    "java": `class Solution {
    public List<String> generateParenthesis(int n) {
        List<String> result = new ArrayList<>();
        backtrack(result, new StringBuilder(), n, 0, 0);
        return result;
    }
    
    private void backtrack(List<String> result, StringBuilder sb, int n, int open, int close) {
        if (sb.length() == 2 * n) {
            result.add(sb.toString());
            return;
        }
        
        if (open < n) {
            sb.append('(');
            backtrack(result, sb, n, open + 1, close);
            sb.deleteCharAt(sb.length() - 1);
        }
        
        if (close < open) {
            sb.append(')');
            backtrack(result, sb, n, open, close + 1);
            sb.deleteCharAt(sb.length() - 1);
        }
    }
}`,
    "python": `class Solution:
    def generateParenthesis(self, n: int) -> List[str]:
        def backtrack(s, open_count, close_count):
            if len(s) == 2 * n:
                result.append(s)
                return
            
            if open_count < n:
                backtrack(s + "(", open_count + 1, close_count)
            
            if close_count < open_count:
                backtrack(s + ")", open_count, close_count + 1)
        
        result = []
        backtrack("", 0, 0)
        return result`,
    "cpp": `class Solution {
public:
    vector<string> generateParenthesis(int n) {
        vector<string> result;
        backtrack(result, "", n, 0, 0);
        return result;
    }
    
private:
    void backtrack(vector<string>& result, string curr, int n, int open, int close) {
        if (curr.size() == 2 * n) {
            result.push_back(curr);
            return;
        }
        
        if (open < n) {
            backtrack(result, curr + "(", n, open + 1, close);
        }
        
        if (close < open) {
            backtrack(result, curr + ")", n, open, close + 1);
        }
    }
};`
  }
},{
  "id": 20,
  "title": "Merge k Sorted Lists",
  "difficulty": "hard",
  "level": "Hard",
  "companies": [
    "Adobe", "Airbnb", "Alibaba", "Amazon", "Apple", "Atlassian",
    "Audible", "Bloomberg", "Box", "ByteDance", "Cisco", "Cohesity",
    "Cruise Automation", "Dropbox", "eBay", "Facebook", "Google",
    "Indeed", "IXL", "LinkedIn", "Lyft", "Mathworks", "Microsoft",
    "Oracle", "Paypal", "Salesforce", "SAP", "Tableau", "Tencent",
    "Twitter", "Uber", "VMware", "Walmart Labs", "Wish", "Yahoo",
    "Yandex", "Zillow"
  ],
  "image": "sum1",
  "description": "Merge k sorted linked lists and return it as one sorted list. Analyze and describe its complexity.",
  "explanation": {
    "approach": "Min Heap (Priority Queue)",
    "timeComplexity": "O(N log k) where N=total nodes, k=lists count",
    "spaceComplexity": "O(k)",
    "steps": [
      "1. Create min-heap storing {node.val, list_index, node}",
      "2. Add first node from each non-empty list to heap",
      "3. Create dummy node for result",
      "4. While heap not empty:",
      "   - Pop smallest node from heap",
      "   - Add to result list",
      "   - If popped node has next, push next node to heap",
      "5. Return dummy.next"
    ],
    "example": {
      "input": '[1->4->5, 1->3->4, 2->6]',
      "trace": [
        'Heap: [(1,0,1a),(1,1,1b),(2,2,2)]',
        'Pop 1a → result=1a, push 4a → [(1b,1),(2,2),(4a,0)]',
        'Pop 1b → result=1a->1b, push 3b → [(2,2),(4a,0),(3b,1)]',
        'Pop 2 → result=1a->1b->2, push 6 → [(3b,1),(4a,0),(6,2)]',
        'Pop 3b → result=1a->1b->2->3b, push 4b → [(4a,0),(4b,1),(6,2)]',
        'Continue... → 1->1->2->3->4->4->5->6'
      ],
      "output": '1->1->2->3->4->4->5->6'
    },
    "example": [
      {
        "num": 1,
        "input": '[1->4->5,1->3->4,2->6]',
        "trace": [
          'Heap extracts min repeatedly',
          'Always picks smallest available node',
          'Result: 1->1->2->3->4->4->5->6'
        ],
        "output": '1->1->2->3->4->4->5->6'
      },
      {
        "num": 2,
        "input": '[]',
        "trace": [
          'Empty lists → return null'
        ],
        "output": 'null'
      },
      {
        "num": 3,
        "input": '[[1],[2]]',
        "trace": [
          'Heap: [(1,0,1),(2,1,2)]',
          'Pop 1 → result=1',
          'Pop 2 → result=1->2'
        ],
        "output": '1->2'
      }
    ]
  },
  "output": '1->1->2->3->4->4->5->6',
  "code": {
    "java": `class Solution {
    public ListNode mergeKLists(ListNode[] lists) {
        PriorityQueue<ListNode> pq = new PriorityQueue<>((a,b) -> a.val - b.val);
        ListNode dummy = new ListNode(0);
        ListNode tail = dummy;
        
        // Add first node from each list
        for (ListNode node : lists) {
            if (node != null) pq.offer(node);
        }
        
        while (!pq.isEmpty()) {
            ListNode node = pq.poll();
            tail.next = node;
            tail = node;
            
            if (node.next != null) {
                pq.offer(node.next);
            }
        }
        return dummy.next;
    }
}`,
    "python": `class Solution:
    def mergeKLists(self, lists: List[Optional[ListNode]]) -> Optional[ListNode]:
        import heapq
        
        heap = []
        dummy = ListNode(0)
        tail = dummy
        
        # Add first node from each list
        for i, node in enumerate(lists):
            if node:
                heapq.heappush(heap, (node.val, i, node))
        
        while heap:
            val, i, node = heapq.heappop(heap)
            tail.next = node
            tail = node
            
            if node.next:
                heapq.heappush(heap, (node.next.val, i, node.next))
        
        return dummy.next`,
    "cpp": `class Solution {
public:
    ListNode* mergeKLists(vector<ListNode*>& lists) {
        auto comp = [](ListNode* a, ListNode* b) { return a->val > b->val; };
        priority_queue<ListNode*, vector<ListNode*>, decltype(comp)> pq(comp);
        ListNode* dummy = new ListNode(0);
        ListNode* tail = dummy;
        
        // Add first node from each list
        for (ListNode* node : lists) {
            if (node) pq.push(node);
        }
        
        while (!pq.empty()) {
            ListNode* node = pq.top(); pq.pop();
            tail->next = node;
            tail = node;
            
            if (node->next) {
                pq.push(node->next);
            }
        }
        return dummy->next;
    }
};`
  }
},
{
  "id": 21,
  "title": "Swap Nodes in Pairs",
  "difficulty": "medium",
  "level": "Medium",
  "companies": [
    "Amazon",
    "Apple",
    "Bloomberg",
    "eBay",
    "Facebook",
    "Google",
    "Lyft",
    "Microsoft",
    "Oracle",
    "SAP",
    "Uber"
  ],
  "image": "sum1",
  "description": "Given a linked list, swap every two adjacent nodes and return its head. You may not modify the values inside the nodes, only nodes themselves may be changed.",
  "explanation": {
    "approach": "Iterative Pointer Swapping",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "steps": [
      "1. Create dummy node pointing to head",
      "2. Initialize prev = dummy, curr = head",
      "3. While curr and curr.next exist (can swap pair):",
      "   - nextPair = curr.next.next (start of next pair)",
      "   - second = curr.next",
      "   - Swap: second.next = curr, curr.next = nextPair",
      "   - Connect: prev.next = second",
      "   - Update: prev = curr, curr = nextPair",
      "4. Return dummy.next"
    ],
    "example": {
      "input": '1->2->3->4',
      "trace": [
        'dummy->1->2->3->4',
        'prev=dummy, curr=1, second=2, nextPair=3',
        'Swap: 2->1->3->4, prev.next=2',
        'prev=1, curr=3, second=4, nextPair=null',
        'Swap: 2->1->4->3, prev.next=4',
        'curr=null → done',
        'Result: 2->1->4->3'
      ],
      "output": '2->1->4->3'
    },
    "example": [
      {
        "num": 1,
        "input": '1->2->3->4',
        "trace": [
          'Pair 1-2 → 2->1',
          'Pair 3-4 → 4->3',
          'Connect: 2->1->4->3'
        ],
        "output": '2->1->4->3'
      },
      {
        "num": 2,
        "input": '1->2',
        "trace": [
          'Single pair: 2->1'
        ],
        "output": '2->1'
      },
      {
        "num": 3,
        "input": '1',
        "trace": [
          'Odd length, last node unchanged: 1'
        ],
        "output": '1'
      }
    ]
  },
  "output": '2->1->4->3',
  "code": {
    "java": `class Solution {
    public ListNode swapPairs(ListNode head) {
        ListNode dummy = new ListNode(0);
        dummy.next = head;
        ListNode prev = dummy;
        
        while (head != null && head.next != null) {
            ListNode first = head;
            ListNode second = head.next;
            ListNode nextPair = second.next;
            
            // Swap nodes
            second.next = first;
            first.next = nextPair;
            
            // Connect to previous
            prev.next = second;
            
            // Move pointers
            prev = first;
            head = nextPair;
        }
        return dummy.next;
    }
}`,
    "python": `class Solution:
    def swapPairs(self, head: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(0, head)
        prev = dummy
        
        while head and head.next:
            first = head
            second = head.next
            next_pair = second.next
            
            # Swap nodes
            second.next = first
            first.next = next_pair
            
            # Connect to previous
            prev.next = second
            prev = first
            head = next_pair
        
        return dummy.next`,
    "cpp": `class Solution {
public:
    ListNode* swapPairs(ListNode* head) {
        ListNode* dummy = new ListNode(0);
        dummy->next = head;
        ListNode* prev = dummy;
        
        while (head && head->next) {
            ListNode* first = head;
            ListNode* second = head->next;
            ListNode* nextPair = second->next;
            
            // Swap nodes
            second->next = first;
            first->next = nextPair;
            
            // Connect to previous
            prev->next = second;
            
            // Move pointers
            prev = first;
            head = nextPair;
        }
        return dummy->next;
    }
};`
  }
}
,{
  "id": 22,
  "title": "Reverse Nodes in k-Group",
  "difficulty": "hard",
  "level": "Hard",
  "companies": [
    "Adobe", "Amazon", "Apple", "ByteDance", "Cisco", "Cohesity",
    "eBay", "Expedia", "Facebook", "Goo", "Google", "Mathworks",
    "Microsoft", "Paypal", "VMware"
  ],
  "image": "sum1",
  "description": "Given a linked list, reverse the nodes of a linked list k at a time and return its modified list. If the number of nodes is not a multiple of k then left-out nodes remain as it is.",
  "explanation": {
    "approach": "Reverse k-Group + Recursive Iteration",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "steps": [
      "1. Use dummy node pointing to head",
      "2. Iterate through list in groups of k nodes",
      "3. For each group with exactly k nodes:",
      "   - Reverse the k nodes using 3-pointer technique",
      "   - Connect reversed group to previous nodes",
      "4. If less than k nodes remain, leave unchanged",
      "5. Continue until end of list"
    ],
    "example": {
      "input": '1->2->3->4->5, k = 2',
      "trace": [
        'dummy->1->2->3->4->5',
        'Group 1 (1,2): reverse → 2->1->3->4->5',
        'Group 2 (3,4): reverse → 2->1->4->3->5',
        'Group 3 (5): <k, leave as is',
        'Result: 2->1->4->3->5'
      ],
      "output": '2->1->4->3->5'
    },
    "example": [
      {
        "num": 1,
        "input": '1->2->3->4->5, k = 2',
        "trace": [
          'Group1: 1->2 → 2->1',
          'Group2: 3->4 → 4->3',
          'Remainder: 5',
          'Result: 2->1->4->3->5'
        ],
        "output": '2->1->4->3->5'
      },
      {
        "num": 2,
        "input": '1->2->3->4->5, k = 3',
        "trace": [
          'Group1: 1->2->3 → 3->2->1',
          'Remainder: 4->5',
          'Result: 3->2->1->4->5'
        ],
        "output": '3->2->1->4->5'
      },
      {
        "num": 3,
        "input": '1->2, k = 3',
        "trace": [
          'Nodes < k, no reversal',
          'Result unchanged: 1->2'
        ],
        "output": '1->2'
      }
    ]
  },
  "output": '2->1->4->3->5',
  "code": {
    "java": `class Solution {
    public ListNode reverseKGroup(ListNode head, int k) {
        ListNode dummy = new ListNode(0);
        dummy.next = head;
        ListNode prevGroupEnd = dummy;
        
        while (true) {
            ListNode kth = getKth(prevGroupEnd, k);
            if (kth == null) break;
            
            ListNode groupStart = prevGroupEnd.next;
            ListNode groupEnd = kth.next;
            
            // Reverse k nodes
            ListNode prev = groupEnd;
            ListNode curr = groupStart;
            while (curr != groupEnd) {
                ListNode next = curr.next;
                curr.next = prev;
                prev = curr;
                curr = next;
            }
            
            // Connect groups
            ListNode newGroupStart = prevGroupEnd.next;
            prevGroupEnd.next = kth;
            prevGroupEnd = groupStart;
        }
        return dummy.next;
    }
    
    private ListNode getKth(ListNode start, int k) {
        while (k > 0 && start != null) {
            start = start.next;
            k--;
        }
        return start;
    }
}`,
    "python": `class Solution:
    def reverseKGroup(self, head: Optional[ListNode], k: int) -> Optional[ListNode]:
        dummy = ListNode(0, head)
        prev_group_end = dummy
        
        while True:
            kth = prev_group_end
            for _ in range(k):
                kth = kth.next
                if not kth:
                    return dummy.next
            
            group_start = prev_group_end.next
            group_end = kth.next
            
            # Reverse k nodes
            prev = group_end
            curr = group_start
            while curr != group_end:
                next_node = curr.next
                curr.next = prev
                prev = curr
                curr = next_node
            
            # Connect groups
            prev_group_end.next = kth
            prev_group_end = group_start
        
        return dummy.next`,
    "cpp": `class Solution {
public:
    ListNode* reverseKGroup(ListNode* head, int k) {
        ListNode* dummy = new ListNode(0);
        dummy->next = head;
        ListNode* prevGroupEnd = dummy;
        
        while (true) {
            ListNode* kth = prevGroupEnd;
            for (int i = 0; i < k; ++i) {
                kth = kth->next;
                if (!kth) return dummy->next;
            }
            
            ListNode* groupStart = prevGroupEnd->next;
            ListNode* groupEnd = kth->next;
            
            // Reverse k nodes
            ListNode* prev = groupEnd;
            ListNode* curr = groupStart;
            while (curr != groupEnd) {
                ListNode* next = curr->next;
                curr->next = prev;
                prev = curr;
                curr = next;
            }
            
            // Connect groups
            prevGroupEnd->next = kth;
            prevGroupEnd = groupStart;
        }
        return dummy->next;
    }
};`
  }
}
,{
  "id": 23,
  "title": "Remove Duplicates from Sorted Array",
  "difficulty": "easy",
  "level": "Easy",
  "companies": [
    "Adobe", "Amazon", "Apple", "Bloomberg", "Cisco", "Cohesity",
    "Facebook", "Google", "Hulu", "Microsoft", "Oracle", "Uber"
  ],
  "image": "sum1",
  "description": "Given a sorted array nums, remove the duplicates in-place such that each element appears only once and return the new length.",
  "explanation": {
    "approach": "Two Pointers In-Place",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "steps": [
      "1. Initialize slow = 1 (first unique position)",
      "2. For fast from 1 to n-1:",
      "   - If nums[fast] != nums[slow-1], copy to slow position",
      "   - slow++ (expand unique region)",
      "3. Return slow as new length",
      "4. Elements beyond slow can be anything [attached_file:1]"
    ],
    "example": {
      "input": 'nums = [1,1,2]',
      "trace": [
        'slow=1, fast=1: nums[1]=1 == nums[0]=1 → skip',
        'fast=2: nums[2]=2 != nums[0]=1 → nums[1]=2, slow=2',
        'Return length=2',
        'Result: [1,2,x]'
      ],
      "output": '2'
    },
    "example": [
      {
        "num": 1,
        "input": 'nums = [1,1,2]',
        "trace": [
          'slow=1',
          'fast=1: duplicate → skip',
          'fast=2: unique → nums[1]=2, slow=2',
          'Return: 2 → [1,2,x]'
        ],
        "output": '2'
      },
      {
        "num": 2,
        "input": 'nums = [0,0,1,1,1,2,2,3,3,4]',
        "trace": [
          'slow=1 → copy 0,1,2,3,4 to positions 1-5',
          'Final: [0,1,2,3,4,x,x,x,x,x]',
          'Return length=5'
        ],
        "output": '5'
      },
      {
        "num": 3,
        "input": 'nums = [1]',
        "trace": [
          'Single element → length=1'
        ],
        "output": '1'
      }
    ]
  },
  "output": '2',
  "code": {
    "java": `class Solution {
    public int removeDuplicates(int[] nums) {
        if (nums.length == 0) return 0;
        
        int slow = 1;
        for (int fast = 1; fast < nums.length; fast++) {
            if (nums[fast] != nums[slow - 1]) {
                nums[slow] = nums[fast];
                slow++;
            }
        }
        return slow;
    }
}`,
    "python": `class Solution:
    def removeDuplicates(self, nums: List[int]) -> int:
        if not nums:
            return 0
        
        slow = 1
        for fast in range(1, len(nums)):
            if nums[fast] != nums[slow - 1]:
                nums[slow] = nums[fast]
                slow += 1
        return slow`,
    "cpp": `class Solution {
public:
    int removeDuplicates(vector<int>& nums) {
        if (nums.empty()) return 0;
        
        int slow = 1;
        for (int fast = 1; fast < nums.size(); fast++) {
            if (nums[fast] != nums[slow - 1]) {
                nums[slow] = nums[fast];
                slow++;
            }
        }
        return slow;
    }
};`
  }
},
{
  "id": 24,
  "title": "Remove Element",
  "difficulty": "easy",
  "level": "Easy",
  "companies": [
    "Amazon",
    "Google",
    "Microsoft"
  ],
  "image": "sum1",
  "description": "Given an array nums and a value val, remove all instances of that value in-place and return the new length.",
  "explanation": {
    "approach": "Two Pointers In-Place",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "steps": [
      "1. Initialize slow = 0 (position for non-val elements)",
      "2. For fast from 0 to n-1:",
      "   - If nums[fast] != val, copy to nums[slow], slow++",
      "   - If nums[fast] == val, skip (overwrite later)",
      "3. Return slow as new length [attached_file:1]",
      "4. Elements beyond slow can be anything"
    ],
    "example": {
      "input": 'nums = [3,2,2,3], val = 3',
      "trace": [
        'slow=0, fast=0: nums[0]=3==3 → skip',
        'fast=1: nums[1]=2!=3 → nums[0]=2, slow=1',
        'fast=2: nums[2]=2!=3 → nums[1]=2, slow=2',
        'fast=3: nums[3]=3==3 → skip',
        'Return length=2',
        'Result: [2,2,3,3]'
      ],
      "output": '2'
    },
    "example": [
      {
        "num": 1,
        "input": 'nums = [3,2,2,3], val = 3',
        "trace": [
          'Keep 2 at pos0, 2 at pos1',
          'Remove two 3s',
          'Result: [2,2,x,x], length=2'
        ],
        "output": '2'
      },
      {
        "num": 2,
        "input": 'nums = [0,1,2,2,3,0,4,2], val = 2',
        "trace": [
          'Keep: 0,1,3,0,4',
          'Remove four 2s',
          'Result: [0,1,3,0,4,x,x,x], length=5'
        ],
        "output": '5'
      },
      {
        "num": 3,
        "input": 'nums = [2,2,2], val = 2',
        "trace": [
          'All elements == val',
          'slow stays at 0',
          'Return length=0'
        ],
        "output": '0'
      }
    ]
  },
  "output": '2',
  "code": {
    "java": `class Solution {
    public int removeElement(int[] nums, int val) {
        int slow = 0;
        for (int fast = 0; fast < nums.length; fast++) {
            if (nums[fast] != val) {
                nums[slow] = nums[fast];
                slow++;
            }
        }
        return slow;
    }
}`,
    "python": `class Solution:
    def removeElement(self, nums: List[int], val: int) -> int:
        slow = 0
        for fast in range(len(nums)):
            if nums[fast] != val:
                nums[slow] = nums[fast]
                slow += 1
        return slow`,
    "cpp": `class Solution {
public:
    int removeElement(vector<int>& nums, int val) {
        int slow = 0;
        for (int fast = 0; fast < nums.size(); fast++) {
            if (nums[fast] != val) {
                nums[slow++] = nums[fast];
            }
        }
        return slow;
    }
};`
  }
},{
  "id": 25,
  "title": "Implement strStr()",
  "difficulty": "easy",
  "level": "Easy",
  "companies": [
    "Amazon", "Apple", "Bloomberg", "Citadel", "Dropbox",
    "eBay", "Facebook", "Google", "Microsoft", "Oracle",
    "Pocket Gems", "VMware"
  ],
  "image": "sum1",
  "description": "Return the index of the first occurrence of needle in haystack, or -1 if needle is not part of haystack.",
  "explanation": {
    "approach": "Sliding Window Two Pointers",
    "timeComplexity": "O(m*n) where m=len(haystack), n=len(needle)",
    "spaceComplexity": "O(1)",
    "steps": [
      "1. Handle edge case: if needle empty, return 0",
      "2. For each position i in haystack where i + len(needle) <= len(haystack):",
      "   - Check if haystack[i:i+len(needle)] == needle",
      "   - If match found, return i",
      "3. If no match found after checking all positions, return -1"
    ],
    "example": {
      "input": 'haystack = "hello", needle = "ll"',
      "trace": [
        'i=0: "he" != "ll"',
        'i=1: "el" != "ll"',
        'i=2: "ll" == "ll" ✓',
        'Return 2'
      ],
      "output": '2'
    },
    "example": [
      {
        "num": 1,
        "input": 'haystack = "hello", needle = "ll"',
        "trace": [
          'i=2: "ll" matches ✓',
          'First occurrence at index 2'
        ],
        "output": '2'
      },
      {
        "num": 2,
        "input": 'haystack = "aaaaa", needle = "bba"',
        "trace": [
          'i=0: "aa" != "bb"',
          'i=1: "aa" != "ba"',
          'i=2: "aa" != "ba"',
          'No match found'
        ],
        "output": '-1'
      },
      {
        "num": 3,
        "input": 'haystack = "mississippi", needle = ""',
        "trace": [
          'Empty needle → return 0 immediately'
        ],
        "output": '0'
      }
    ]
  },
  "output": '2',
  "code": {
    "java": `class Solution {
    public int strStr(String haystack, String needle) {
        if (needle.length() == 0) return 0;
        
        for (int i = 0; i <= haystack.length() - needle.length(); i++) {
            if (haystack.substring(i, i + needle.length()).equals(needle)) {
                return i;
            }
        }
        return -1;
    }
}`,
    "python": `class Solution:
    def strStr(self, haystack: str, needle: str) -> int:
        if not needle:
            return 0
        
        for i in range(len(haystack) - len(needle) + 1):
            if haystack[i:i+len(needle)] == needle:
                return i
        return -1`,
    "cpp": `class Solution {
public:
    int strStr(string haystack, string needle) {
        if (needle.empty()) return 0;
        
        for (int i = 0; i <= (int)haystack.size() - (int)needle.size(); i++) {
            if (haystack.substr(i, needle.size()) == needle) {
                return i;
            }
        }
        return -1;
    }
};`
  }
},
{
  "id": 26,
  "title": "Divide Two Integers",
  "difficulty": "medium",
  "level": "Medium",
  "companies": [
    "Adobe", "Amazon", "Apple", "Bloomberg", "Facebook",
    "Google", "Microsoft", "Oracle", "Riot Games"
  ],
  "image": "sum1",
  "description": "Given two integers dividend and divisor, divide two integers without using multiplication, division and mod operator. Return the quotient after dividing dividend by divisor. Truncate toward zero.",
  "explanation": {
    "approach": "Bit Manipulation (Binary Search on Powers of 2)",
    "timeComplexity": "O(log dividend)",
    "spaceComplexity": "O(1)",
    "steps": [
      "1. Handle edge cases: dividend=0, divisor=±1, overflow",
      "2. Convert to positive: track sign, use absolutes",
      "3. Initialize quotient=0",
      "4. While dividend >= divisor:",
      "   - Find largest 2^x where divisor*2^x <= dividend",
      "   - Add 2^x to quotient",
      "   - Subtract divisor*2^x from dividend",
      "5. Apply sign, clamp to 32-bit range, return"
    ],
    "example": {
      "input": 'dividend = 10, divisor = 3',
      "trace": [
        '10 >= 3 ✓',
        '3<<1=6 <=10 → quotient+=2=2, dividend-=6=4',
        '4 >= 3 ✓',
        '3<<0=3 <=4 → quotient+=1=3, dividend-=3=1',
        '1 < 3 → stop',
        'Result: 3'
      ],
      "output": '3'
    },
    "example": [
      {
        "num": 1,
        "input": 'dividend = 10, divisor = 3',
        "trace": [
          '10-6=4 (2*3), quotient=2',
          '4-3=1 (1*3), quotient=3',
          'Result: 3 (10//3=3)'
        ],
        "output": '3'
      },
      {
        "num": 2,
        "input": 'dividend = 7, divisor = -3',
        "trace": [
          'sign=-1, abs: 7÷3',
          '7-6=1 (2*3), quotient=2',
          'Apply sign: -2',
          'Result: -2'
        ],
        "output": '-2'
      },
      {
        "num": 3,
        "input": 'dividend = (-2147483648), divisor = (-1)',
        "trace": [
          'Overflow case: return 2147483647'
        ],
        "output": '2147483647'
      }
    ]
  },
  "output": '3',
  "code": {
    "java": `class Solution {
    public int divide(int dividend, int divisor) {
        if (dividend == 0) return 0;
        
        int sign = ((dividend < 0) ^ (divisor < 0)) ? -1 : 1;
        long absDividend = Math.abs((long)dividend);
        long absDivisor = Math.abs((long)divisor);
        
        if (absDivisor == 1) return (int)(sign * Math.min(absDividend, Integer.MAX_VALUE));
        
        long quotient = 0;
        while (absDividend >= absDivisor) {
            long temp = absDivisor;
            long multiple = 1;
            while (absDividend >= (temp << 1)) {
                temp <<= 1;
                multiple <<= 1;
            }
            absDividend -= temp;
            quotient += multiple;
        }
        
        long result = sign * quotient;
        return (int)(result > Integer.MAX_VALUE ? Integer.MAX_VALUE : result);
    }
}`,
    "python": `class Solution:
    def divide(self, dividend: int, divisor: int) -> int:
        if dividend == 0:
            return 0
        
        sign = -1 if (dividend < 0) ^ (divisor < 0) else 1
        dividend, divisor = abs(dividend), abs(divisor)
        
        if divisor == 1:
            return min(dividend * sign, 2147483647)
        
        quotient = 0
        while dividend >= divisor:
            temp, multiple = divisor, 1
            while dividend >= (temp << 1):
                temp <<= 1
                multiple <<= 1
            dividend -= temp
            quotient += multiple
        
        result = quotient * sign
        return 2147483647 if result > 2147483647 else result`,
    "cpp": `class Solution {
public:
    int divide(int dividend, int divisor) {
        if (dividend == 0) return 0;
        
        int sign = ((dividend < 0) ^ (divisor < 0)) ? -1 : 1;
        long absDividend = abs((long)dividend);
        long absDivisor = abs((long)divisor);
        
        if (absDivisor == 1) return sign * min(absDividend, (long)INT_MAX);
        
        long quotient = 0;
        while (absDividend >= absDivisor) {
            long temp = absDivisor;
            long multiple = 1;
            while (absDividend >= (temp << 1)) {
                temp <<= 1;
                multiple <<= 1;
            }
            absDividend -= temp;
            quotient += multiple;
        }
        
        long result = sign * quotient;
        return result > INT_MAX ? INT_MAX : result;
    }
};`
  }
}
,{
  "id": 27,
  "title": "Substring with Concatenation of All Words",
  "difficulty": "hard",
  "level": "Hard",
  "companies": [
    "Adobe",
    "Amazon",
    "Apple",
    "Facebook",
    "Google",
    "Microsoft"
  ],
  "image": "sum1",
  "description": "Find all starting indices of substring(s) in s that is a concatenation of each word in words exactly once without intervening characters.",
  "explanation": {
    "approach": "Sliding Window + HashMap Word Count",
    "timeComplexity": "O(n * m) where n=len(s), m=word length",
    "spaceComplexity": "O(k) where k=number of unique words",
    "steps": [
      "1. Create word count map from words list",
      "2. wordLen = len(words[0]), totalLen = wordLen * len(words)",
      "3. For each starting position i from 0 to len(s)-totalLen:",
      "   - Create window word count map for s[i:i+totalLen]",
      "   - If window map == required map, add i to result",
      "4. Return all valid starting indices"
    ],
    "example": {
      "input": 's = "barfoothefoobarman", words = ["foo","bar"]',
      "trace": [
        'wordLen=3, totalLen=6, required={"foo":1,"bar":1}',
        'i=0: "barfoo" → {"bar":1,"foo":1} ✓ → add 0',
        'i=1: "arfoot" → {"ar":1,"foo":1,"t":1} ✗',
        'i=9: "foobar" → {"foo":1,"bar":1} ✓ → add 9',
        'Result: [0,9]'
      ],
      "output": '[0,9]'
    },
    "example": [
      {
        "num": 1,
        "input": 's = "barfoothefoobarman", words = ["foo","bar"]',
        "trace": [
          'i=0: "barfoo" ✓',
          'i=9: "foobar" ✓',
          'Valid starts: [0,9]'
        ],
        "output": '[0,9]'
      },
      {
        "num": 2,
        "input": 's = "wordgoodgoodgoodbestword", words = ["word","good","best","word"]',
        "trace": [
          'required={"word":2,"good":1,"best":1}, totalLen=16',
          'No 16-char substring matches exact word counts',
          'Result: []'
        ],
        "output": '[]'
      },
      {
        "num": 3,
        "input": 's = "aaa", words = ["a","a"]',
        "trace": [
          'i=0: "aa" → {"a":2} ✓',
          'Result: [0]'
        ],
        "output": '[0]'
      }
    ]
  },
  "output": '[0,9]',
  "code": {
    "java": `class Solution {
    public List<Integer> findSubstring(String s, String[] words) {
        List<Integer> result = new ArrayList<>();
        if (words.length == 0) return result;
        
        int wordLen = words[0].length();
        int totalLen = wordLen * words.length;
        if (s.length() < totalLen) return result;
        
        Map<String, Integer> required = new HashMap<>();
        for (String word : words) {
            required.put(word, required.getOrDefault(word, 0) + 1);
        }
        
        for (int i = 0; i <= s.length() - totalLen; i++) {
            Map<String, Integer> window = new HashMap<>();
            for (int j = 0; j < words.length; j++) {
                String word = s.substring(i + j * wordLen, i + (j + 1) * wordLen);
                window.put(word, window.getOrDefault(word, 0) + 1);
            }
            if (window.equals(required)) {
                result.add(i);
            }
        }
        return result;
    }
}`,
    "python": `class Solution:
    def findSubstring(self, s: str, words: List[str]) -> List[int]:
        if not words:
            return []
        
        word_len = len(words[0])
        total_len = word_len * len(words)
        if len(s) < total_len:
            return []
        
        required = {}
        for word in words:
            required[word] = required.get(word, 0) + 1
        
        result = []
        for i in range(len(s) - total_len + 1):
            window = {}
            for j in range(len(words)):
                word = s[i + j * word_len : i + (j + 1) * word_len]
                window[word] = window.get(word, 0) + 1
            
            if window == required:
                result.append(i)
        
        return result`,
    "cpp": `class Solution {
public:
    vector<int> findSubstring(string s, vector<string>& words) {
        vector<int> result;
        if (words.empty()) return result;
        
        int wordLen = words[0].size();
        int totalLen = wordLen * words.size();
        if (s.size() < totalLen) return result;
        
        unordered_map<string, int> required;
        for (string& word : words) {
            required[word]++;
        }
        
        for (int i = 0; i <= (int)s.size() - totalLen; i++) {
            unordered_map<string, int> window;
            bool valid = true;
            for (int j = 0; j < words.size(); j++) {
                string word = s.substr(i + j * wordLen, wordLen);
                window[word]++;
                if (required.find(word) == required.end()) {
                    valid = false;
                    break;
                }
            }
            if (valid && window == required) {
                result.push_back(i);
            }
        }
        return result;
    }
};`
  }
},
{
  "id": 28,
  "title": "Next Permutation",
  "difficulty": "medium",
  "level": "Medium",
  "companies": [
    "Adobe", "Amazon", "Apple", "Bloomberg", "ByteDance", "eBay",
    "Facebook", "Google", "Houzz", "caMorgan", "Microsoft", "Quora",
    "Rubrik", "Sumologic", "Uber"
  ],
  "image": "sum1",
  "description": "Implement next permutation, which rearranges numbers into the lexicographically next greater permutation. If not possible, rearrange as lowest possible order (sorted ascending). Must be in-place with O(1) extra memory.",
  "explanation": {
    "approach": "Find Pivot + Reverse Suffix",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "steps": [
      "1. Find largest i where nums[i] < nums[i+1] (pivot)",
      "2. If no such i exists, array is reverse sorted → reverse entire array",
      "3. Find largest j > i where nums[j] > nums[i] (successor)",
      "4. Swap nums[i] and nums[j]",
      "5. Reverse suffix from i+1 to end",
      "6. Result is next lexicographically greater permutation [attached_file:1]"
    ],
    "example": {
      "input": 'nums = [1,2,3]',
      "trace": [
        'i=1: nums[1]=2 < nums[2]=3 ✓ (pivot=1)',
        'j=2: nums[2]=3 > nums[1]=2 ✓',
        'Swap: [1,3,2]',
        'Reverse suffix i+1=2 to end: already single element',
        'Result: [1,3,2]'
      ],
      "output": '[1,3,2]'
    },
    "example": [
      {
        "num": 1,
        "input": 'nums = [1,2,3]',
        "trace": [
          'pivot i=1 (2<3)',
          'successor j=2 (3>2)',
          'swap → [1,3,2]',
          'reverse suffix → [1,3,2]'
        ],
        "output": '[1,3,2]'
      },
      {
        "num": 2,
        "input": 'nums = [3,2,1]',
        "trace": [
          'No i where nums[i] < nums[i+1]',
          'Reverse entire: [1,2,3]'
        ],
        "output": '[1,2,3]'
      },
      {
        "num": 3,
        "input": 'nums = [1,1,5]',
        "trace": [
          'pivot i=1 (1<5)',
          'successor j=2 (5>1)',
          'swap → [1,5,1]',
          'reverse suffix → [1,5,1]'
        ],
        "output": '[1,5,1]'
      }
    ]
  },
  "output": '[1,3,2]',
  "code": {
    "java": `class Solution {
    public void nextPermutation(int[] nums) {
        int i = nums.length - 2;
        while (i >= 0 && nums[i] >= nums[i + 1]) i--;
        
        if (i >= 0) {
            int j = nums.length - 1;
            while (nums[j] <= nums[i]) j--;
            swap(nums, i, j);
        }
        
        reverse(nums, i + 1, nums.length - 1);
    }
    
    private void swap(int[] nums, int i, int j) {
        int temp = nums[i];
        nums[i] = nums[j];
        nums[j] = temp;
    }
    
    private void reverse(int[] nums, int start, int end) {
        while (start < end) {
            swap(nums, start++, end--);
        }
    }
}`,
    "python": `class Solution:
    def nextPermutation(self, nums: List[int]) -> None:
        """
        Do not return anything, modify nums in-place instead.
        """
        i = len(nums) - 2
        while i >= 0 and nums[i] >= nums[i + 1]:
            i -= 1
        
        if i >= 0:
            j = len(nums) - 1
            while nums[j] <= nums[i]:
                j -= 1
            nums[i], nums[j] = nums[j], nums[i]
        
        nums[i + 1:] = reversed(nums[i + 1:])`,
    "cpp": `class Solution {
public:
    void nextPermutation(vector<int>& nums) {
        int i = nums.size() - 2;
        while (i >= 0 && nums[i] >= nums[i + 1]) i--;
        
        if (i >= 0) {
            int j = nums.size() - 1;
            while (nums[j] <= nums[i]) j--;
            swap(nums[i], nums[j]);
        }
        
        reverse(nums.begin() + i + 1, nums.end());
    }
};`
  }
}
,{
  "id": 29,
  "title": "Longest Valid Parentheses",
  "difficulty": "hard",
  "level": "Hard",
  "companies": [
    "Adobe", "Amazon", "Apple", "Citadel", "Expedia",
    "Facebook", "Google", "Microsoft", "Oracle", "Samsung",
    "Uber", "Yahoo"
  ],
  "image": "sum1",
  "description": "Given a string containing just the characters '(' and ')', find the length of the longest valid (well-formed) parentheses substring.",
  "explanation": {
    "approach": "Stack + Last Valid Length",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "steps": [
      "1. Initialize maxLen=0, last=-1 (last invalid position), stack=[]",
      "2. For each index i with char c:",
      "   - If '(': push i to stack",
      "   - If ')':",
      "     - If stack empty: last=i (invalid)",
      "     - Else: pop stack, if stack empty: length=i-last, else: length=i-stack.top()-1",
      "     - Update maxLen = max(maxLen, length)",
      "3. Return maxLen"
    ],
    "example": {
      "input": 's = ")()())"',
      "trace": [
        'i=0 ")": stack empty → last=0',
        'i=1 "(": stack=[1]',
        'i=2 ")": pop 1 → stack=[], length=2-0=2, maxLen=2',
        'i=3 "(": stack=[3]',
        'i=4 ")": pop 3 → stack=[], length=4-0=4, maxLen=4',
        'i=5 ")": stack empty → last=5',
        'Result: 4'
      ],
      "output": '4'
    },
    "example": [
      {
        "num": 1,
        "input": 's = "(())"',
        "trace": [
          'i=0 "(": stack=[0]',
          'i=1 "(": stack=[0,1]',
          'i=2 ")": pop 1 → stack=[0], length=2-0-1=1',
          'i=3 ")": pop 0 → stack=[], length=3-(-1)=4, maxLen=4'
        ],
        "output": '4'
      },
      {
        "num": 2,
        "input": 's = "(()"',
        "trace": [
          'i=0 "(": stack=[0]',
          'i=1 "(": stack=[0,1]',
          'i=2 ")": pop 1 → stack=[0], length=2-0-1=1, maxLen=2'
        ],
        "output": '2'
      },
      {
        "num": 3,
        "input": 's = ")()())"',
        "trace": [
          'Two valid "()": length 2 each',
          'Longest consecutive: "()()" length 4'
        ],
        "output": '4'
      }
    ]
  },
  "output": '4',
  "code": {
    "java": `class Solution {
    public int longestValidParentheses(String s) {
        int maxLen = 0, last = -1;
        Stack<Integer> stack = new Stack<>();
        
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) == '(') {
                stack.push(i);
            } else {
                if (stack.isEmpty()) {
                    last = i;
                } else {
                    stack.pop();
                    int length = stack.isEmpty() ? i - last : i - stack.peek() - 1;
                    maxLen = Math.max(maxLen, length);
                }
            }
        }
        return maxLen;
    }
}`,
    "python": `class Solution:
    def longestValidParentheses(self, s: str) -> int:
        max_len = 0
        last = -1
        stack = []
        
        for i, c in enumerate(s):
            if c == '(':
                stack.append(i)
            else:
                if not stack:
                    last = i
                else:
                    stack.pop()
                    length = i - last if not stack else i - stack[-1] - 1
                    max_len = max(max_len, length)
        
        return max_len`,
    "cpp": `class Solution {
public:
    int longestValidParentheses(string s) {
        int maxLen = 0;
        int last = -1;
        stack<int> st;
        
        for (int i = 0; i < s.size(); i++) {
            if (s[i] == '(') {
                st.push(i);
            } else {
                if (st.empty()) {
                    last = i;
                } else {
                    st.pop();
                    int length = st.empty() ? i - last : i - st.top() - 1;
                    maxLen = max(maxLen, length);
                }
            }
        }
        return maxLen;
    }
};`
  }
},
{
  "id": 30,
  "title": "Search in Rotated Sorted Array",
  "difficulty": "medium",
  "level": "Medium",
  "companies": [
    "Adobe", "Alibaba", "Amazon", "Apple", "Baidu", "Bloomberg",
    "ByteDance", "Cisco", "eBay", "Expedia", "Facebook", "Goldman Sachs",
    "Google", "caMorgan", "LinkedIn", "Microsoft", "NetEase", "Nutanix",
    "Nvidia", "Oracle", "Samsung", "Snapchat", "Tencent", "Tesla",
    "TripAdvisor", "Twitch", "Uber", "Visa", "VMware", "Walmart Labs",
    "Yahoo", "Zillow", "Zulily"
  ],
  "image": "sum1",
  "description": "Search in a rotated sorted array. Return index of target if found, -1 otherwise. O(log n) runtime required.",
  "explanation": {
    "approach": "Binary Search on Rotated Array",
    "timeComplexity": "O(log n)",
    "spaceComplexity": "O(1)",
    "steps": [
      "1. Standard binary search template: left=0, right=n-1",
      "2. While left <= right:",
      "   - mid = left + (right-left)/2",
      "   - If nums[mid] == target: return mid",
      "   - Determine which half is sorted:",
      "     - If nums[left] <= nums[mid]: left half sorted",
      "       - target in left half? → right=mid-1",
      "       - else → left=mid+1",
      "     - Else: right half sorted",
      "       - target in right half? → left=mid+1",
      "       - else → right=mid-1",
      "3. Return -1 if not found"
    ],
    "example": {
      "input": 'nums = [4,5,6,7,0,1,2], target = 0',
      "trace": [
        'left=0(4), right=6(2), mid=3(7)',
        'left=0≤mid=3: sorted → 0<4? no → left=4',
        'left=4(0), right=6(2), mid=5(1)',
        'left=4≤mid=5: 0≤1 ✓ → 0==0 ✓ → return 4'
      ],
      "output": '4'
    },
    "example": [
      {
        "num": 1,
        "input": 'nums = [4,5,6,7,0,1,2], target = 0',
        "trace": [
          'Binary search adapts to rotation',
          'Finds target=0 at index 4'
        ],
        "output": '4'
      },
      {
        "num": 2,
        "input": 'nums = [4,5,6,7,0,1,2], target = 3',
        "trace": [
          '3 not present in rotated array',
          'Binary search eliminates regions → -1'
        ],
        "output": '-1'
      },
      {
        "num": 3,
        "input": 'nums = [1], target = 0',
        "trace": [
          'Single element, no match → -1'
        ],
        "output": '-1'
      }
    ]
  },
  "output": '4',
  "code": {
    "java": `class Solution {
    public int search(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        
        while (left <= right) {
            int mid = left + (right - left) / 2;
            
            if (nums[mid] == target) return mid;
            
            if (nums[left] <= nums[mid]) {
                // Left half is sorted
                if (target >= nums[left] && target < nums[mid]) {
                    right = mid - 1;
                } else {
                    left = mid + 1;
                }
            } else {
                // Right half is sorted
                if (target > nums[mid] && target <= nums[right]) {
                    left = mid + 1;
                } else {
                    right = mid - 1;
                }
            }
        }
        return -1;
    }
}`,
    "python": `class Solution:
    def search(self, nums: List[int], target: int) -> int:
        left, right = 0, len(nums) - 1
        
        while left <= right:
            mid = left + (right - left) // 2
            
            if nums[mid] == target:
                return mid
            
            if nums[left] <= nums[mid]:
                # Left half sorted
                if nums[left] <= target < nums[mid]:
                    right = mid - 1
                else:
                    left = mid + 1
            else:
                # Right half sorted
                if nums[mid] < target <= nums[right]:
                    left = mid + 1
                else:
                    right = mid - 1
        
        return -1`,
    "cpp": `class Solution {
public:
    int search(vector<int>& nums, int target) {
        int left = 0, right = nums.size() - 1;
        
        while (left <= right) {
            int mid = left + (right - left) / 2;
            
            if (nums[mid] == target) return mid;
            
            if (nums[left] <= nums[mid]) {
                if (target >= nums[left] && target < nums[mid]) {
                    right = mid - 1;
                } else {
                    left = mid + 1;
                }
            } else {
                if (target > nums[mid] && target <= nums[right]) {
                    left = mid + 1;
                } else {
                    right = mid - 1;
                }
            }
        }
        return -1;
    }
};`
  }
},
{
  "id": 31,
  "title": "Find First and Last Position of Element in Sorted Array",
  "difficulty": "medium",
  "level": "Medium",
  "companies": [
    "Amazon", "Apple", "Bloomberg", "Facebook", "Google",
    "LinkedIn", "Microsoft", "Oracle", "Qualtrics", "Uber",
    "Visa", "Yahoo", "Yandex"
  ],
  "image": "sum1",
  "description": "Given a sorted array nums, find the starting and ending position of a given target value. O(log n) required. Return [-1,-1] if not found.",
  "explanation": {
    "approach": "Two Binary Searches (Leftmost + Rightmost)",
    "timeComplexity": "O(log n)",
    "spaceComplexity": "O(1)",
    "steps": [
      "1. Binary search for leftmost position:",
      "   - While left <= right, mid = left+(right-left)/2",
      "   - If nums[mid] >= target: right=mid-1 (search left)",
      "   - Else: left=mid+1",
      "   - left is first >= target position",
      "2. Binary search for rightmost position:",
      "   - Similar but nums[mid] > target: left=mid+1",
      "3. Validate: if nums[leftmost] != target return [-1,-1]",
      "4. Return [leftmost, rightmost]"
    ],
    "example": {
      "input": 'nums = [5,7,7,8,8,10], target = 8',
      "trace": [
        'Leftmost search → left=3 (first 8)',
        'Rightmost search → right=4 (last 8)',
        'nums[3]=8 ✓ → return [3,4]'
      ],
      "output": '[3,4]'
    },
    "example": [
      {
        "num": 1,
        "input": 'nums = [5,7,7,8,8,10], target = 8',
        "trace": [
          'Leftmost: binary search finds index 3',
          'Rightmost: binary search finds index 4',
          'Range: [3,4]'
        ],
        "output": '[3,4]'
      },
      {
        "num": 2,
        "input": 'nums = [5,7,7,8,8,10], target = 6',
        "trace": [
          'Leftmost search → left=3',
          'nums[3]=8 != 6 → invalid',
          'Return [-1,-1]'
        ],
        "output": '[-1,-1]'
      },
      {
        "num": 3,
        "input": 'nums = [1], target = 1',
        "trace": [
          'Leftmost=rightmost=0',
          'nums[0]=1 ✓',
          'Return [0,0]'
        ],
        "output": '[0,0]'
      }
    ]
  },
  "output": '[3,4]',
  "code": {
    "java": `class Solution {
    public int[] searchRange(int[] nums, int target) {
        int left = searchLeft(nums, target);
        if (left == -1 || nums[left] != target) return new int[]{-1, -1};
        return new int[]{left, searchRight(nums, target)};
    }
    
    private int searchLeft(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] >= target) right = mid - 1;
            else left = mid + 1;
        }
        return left;
    }
    
    private int searchRight(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] > target) right = mid - 1;
            else left = mid + 1;
        }
        return right;
    }
}`,
    "python": `class Solution:
    def searchRange(self, nums: List[int], target: int) -> List[int]:
        def search_left():
            l, r = 0, len(nums) - 1
            while l <= r:
                m = l + (r - l) // 2
                if nums[m] >= target:
                    r = m - 1
                else:
                    l = m + 1
            return l
        
        def search_right():
            l, r = 0, len(nums) - 1
            while l <= r:
                m = l + (r - l) // 2
                if nums[m] > target:
                    r = m - 1
                else:
                    l = m + 1
            return r
        
        left = search_left()
        if left == len(nums) or nums[left] != target:
            return [-1, -1]
        return [left, search_right()]`,
    "cpp": `class Solution {
public:
    vector<int> searchRange(vector<int>& nums, int target) {
        int left = searchLeft(nums, target);
        if (left == nums.size() || nums[left] != target) 
            return {-1, -1};
        return {left, searchRight(nums, target)};
    }
    
private:
    int searchLeft(vector<int>& nums, int target) {
        int left = 0, right = nums.size() - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] >= target) right = mid - 1;
            else left = mid + 1;
        }
        return left;
    }
    
    int searchRight(vector<int>& nums, int target) {
        int left = 0, right = nums.size() - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] > target) right = mid - 1;
            else left = mid + 1;
        }
        return right;
    }
};`
  }
},{
  "id": 33,
  "title": "Count and Say",
  "difficulty": "easy",
  "level": "Easy",
  "companies": [
    "Amazon",
    "Apple",
    "Bloomberg",
    "Epic Systems",
    "Facebook",
    "Google",
    "Microsoft",
    "Oracle"
  ],
  "description": "Given an integer n where 1 ≤ n ≤ 30, generate the nth term of the count-and-say sequence. The sequence starts: 1, 11, 21, 1211, 111221.",
  "explanation": {
    "approach": "Iterative String Building",
    "timeComplexity": "O(n * m) where m is max sequence length",
    "spaceComplexity": "O(m)",
    "steps": [
      "1. Start with base case: result = '1' for n=1",
      "2. For i from 2 to n: build next string by counting consecutive digits",
      "3. Scan previous string, count runs of identical digits",
      "4. Append 'count + digit' for each run to build next term",
      "5. Return final string after n iterations"
    ],
    "example": {
      "input": 'n = 4',
      "trace": [
        'n=1: "1"',
        'n=2: "11" (one 1)',
        'n=3: "21" (two 1s)',
        'n=4: "1211" (one 2, one 1)'
      ],
      "output": '"1211"'
    },
    "example": [
      {
        "num": 1,
        "input": 'n = 1',
        "trace": [
          'Base case: return "1"'
        ],
        "output": '"1"'
      },
      {
        "num": 2,
        "input": 'n = 4',
        "trace": [
          '1 → 11 → 21 → 1211'
        ],
        "output": '"1211"'
      },
      {
        "num": 3,
        "input": 'n = 5',
        "trace": [
          '1211 → one 1, one 2, two 1s → "111221"'
        ],
        "output": '"111221"'
      }
    ]
  },
  "output": '"1211"',
  "code": {
    "java": `class Solution {
    public String countAndSay(int n) {
        if (n == 1) return "1";
        String seq = "1";
        for (int i = 2; i <= n; i++) {
            StringBuilder result = new StringBuilder();
            int count = 1;
            for (int j = 1; j < seq.length(); j++) {
                if (seq.charAt(j) == seq.charAt(j - 1)) {
                    count++;
                } else {
                    result.append(count).append(seq.charAt(j - 1));
                    count = 1;
                }
            }
            result.append(count).append(seq.charAt(seq.length() - 1));
            seq = result.toString();
        }
        return seq;
    }
}`,
    "python": `class Solution:
    def countAndSay(self, n: int) -> str:
        if n == 1:
            return "1"
        seq = "1"
        for i in range(2, n + 1):
            result = ""
            count = 1
            for j in range(1, len(seq)):
                if seq[j] == seq[j - 1]:
                    count += 1
                else:
                    result += str(count) + seq[j - 1]
                    count = 1
            result += str(count) + seq[-1]
            seq = result
        return seq`,
    "cpp": `class Solution {
public:
    string countAndSay(int n) {
        if (n == 1) return "1";
        string seq = "1";
        for (int i = 2; i <= n; i++) {
            string result = "";
            int count = 1;
            for (size_t j = 1; j < seq.length(); j++) {
                if (seq[j] == seq[j - 1]) {
                    count++;
                } else {
                    result += to_string(count) + seq[j - 1];
                    count = 1;
                }
            }
            result += to_string(count) + seq.back();
            seq = result;
        }
        return seq;
    }
};`,
    "javascript": `var countAndSay = function(n) {
    if (n === 1) return "1";
    let seq = "1";
    for (let i = 2; i <= n; i++) {
        let result = "";
        let count = 1;
        for (let j = 1; j < seq.length; j++) {
            if (seq[j] === seq[j - 1]) {
                count++;
            } else {
                result += count + seq[j - 1];
                count = 1;
            }
        }
        result += count + seq.slice(-1);
        seq = result;
    }
    return seq;
};`
  }
},{
  "id": 34,
  "title": "Combination Sum",
  "difficulty": "medium",
  "level": "Medium",
  "companies": [
    "Airbnb",
    "Amazon",
    "Apple",
    "Bloomberg",
    "Facebook",
    "Goldman Sachs",
    "Google",
    "IXL",
    "LinkedIn",
    "Microsoft",
    "Quora",
    "Snapchat",
    "Square",
    "Uber",
    "VMware",
    "Walmart Labs",
    "Yelp"
  ],
  "description": "Given a set of candidate numbers (candidates) (without duplicates) and a target number (target), find all unique combinations in candidates where the candidate numbers sum to target. The same repeated number may be chosen unlimited number of times. The solution set must not contain duplicate combinations.",
  "explanation": {
    "approach": "Backtracking with Index Tracking",
    "timeComplexity": "O(N^(T/M + 1)) where N is candidates length, T is target, M is min candidate",
    "spaceComplexity": "O(T/M)",
    "steps": [
      "1. Sort candidates array (optional but helps early termination)",
      "2. Use backtracking with parameters: startIndex, remaining sum, current path",
      "3. Base case: if remaining == 0, add copy of current path to result",
      "4. For each candidate from startIndex to end:",
      "   - Add candidate to current path",
      "   - Recurse with same startIndex (unlimited usage), remaining - candidate",
      "   - Backtrack: remove last element from path",
      "5. Skip if remaining < current candidate (optimization)"
    ],
    "example": {
      "input": "candidates = [2,3,6,7], target = 7",
      "trace": [
        "Start with [7] → sum=7 ✓",
        "Start with 2 → [2,2,3] → sum=7 ✓",
        "[2,2,2] → remaining=1 < 2 → prune",
        "[3,...] → 3+3+1 invalid",
        "[6,...] → remaining=1 < 6 → prune"
      ],
      "output": "[[7],[2,2,3]]"
    },
    "example": [
      {
        "num": 1,
        "input": "candidates = [2,3,6,7], target = 7",
        "trace": [
          "[7]",
          "[2,2,3]"
        ],
        "output": "[[7],[2,2,3]]"
      },
      {
        "num": 2,
        "input": "candidates = [2,3,5], target = 8",
        "trace": [
          "[2,2,2,2]",
          "[2,3,3]",
          "[3,5]"
        ],
        "output": "[[2,2,2,2],[2,3,3],[3,5]]"
      }
    ]
  },
  "output": "[[7],[2,2,3]]",
  "code": {
    "java": `class Solution {
    public List<List<Integer>> combinationSum(int[] candidates, int target) {
        List<List<Integer>> result = new ArrayList<>();
        backtrack(candidates, target, 0, new ArrayList<>(), result);
        return result;
    }
    
    private void backtrack(int[] candidates, int target, int start, 
                          List<Integer> path, List<List<Integer>> result) {
        if (target == 0) {
            result.add(new ArrayList<>(path));
            return;
        }
        if (target < 0) return;
        
        for (int i = start; i < candidates.length; i++) {
            path.add(candidates[i]);
            backtrack(candidates, target - candidates[i], i, path, result);
            path.remove(path.size() - 1);
        }
    }
}`,
    "python": `class Solution:
    def combinationSum(self, candidates: List[int], target: int) -> List[List[int]]:
        def backtrack(start, remaining, path):
            if remaining == 0:
                result.append(path[:])
                return
            if remaining < 0:
                return
            
            for i in range(start, len(candidates)):
                path.append(candidates[i])
                backtrack(i, remaining - candidates[i], path)
                path.pop()
        
        result = []
        backtrack(0, target, [])
        return result`,
    "cpp": `class Solution {
public:
    vector<vector<int>> combinationSum(vector<int>& candidates, int target) {
        vector<vector<int>> result;
        vector<int> path;
        backtrack(candidates, target, 0, path, result);
        return result;
    }
    
private:
    void backtrack(vector<int>& candidates, int target, int start,
                   vector<int>& path, vector<vector<int>>& result) {
        if (target == 0) {
            result.push_back(path);
            return;
        }
        if (target < 0) return;
        
        for (int i = start; i < candidates.size(); i++) {
            path.push_back(candidates[i]);
            backtrack(candidates, target - candidates[i], i, path, result);
            path.pop_back();
        }
    }
};`,
    "javascript": `var combinationSum = function(candidates, target) {
    const result = [];
    
    function backtrack(start, remaining, path) {
        if (remaining === 0) {
            result.push([...path]);
            return;
        }
        if (remaining < 0) return;
        
        for (let i = start; i < candidates.length; i++) {
            path.push(candidates[i]);
            backtrack(i, remaining - candidates[i], path);
            path.pop();
        }
    }
    
    backtrack(0, target, []);
    return result;
};`
  }
},{
  "id": 35,
  "title": "Combination Sum II",
  "difficulty": "medium",
  "level": "Medium",
  "companies": [
    "Amazon",
    "Apple",
    "Facebook",
    "Google",
    "LinkedIn",
    "Microsoft",
    "Nutanix",
    "Snapchat",
    "Uber",
    "Walmart Labs"
  ],
  "description": "Given a collection of candidate numbers (candidates) and a target number (target), find all unique combinations where the candidate numbers sum to target. Each number in candidates may only be used once. The solution set must not contain duplicate combinations.",
  "explanation": {
    "approach": "Backtracking with Sorting + Skip Duplicates",
    "timeComplexity": "O(2^N * K) where N is candidates length, K is avg combination length",
    "spaceComplexity": "O(T/M + N)",
    "steps": [
      "1. Sort candidates to handle duplicates easily",
      "2. Backtracking with parameters: startIndex, remaining sum, current path",
      "3. Base case: if remaining == 0, add copy of current path to result",
      "4. For each candidate from startIndex to end:",
      "   - Skip duplicates: if i > start && candidates[i] == candidates[i-1], continue",
      "   - Add candidate to path, recurse with startIndex+1 (one-time use), remaining - candidate",
      "   - Backtrack: remove last element",
      "5. Prune if remaining < current candidate"
    ],
    "example": {
      "input": "candidates = [10,1,2,7,6,1,5], target = 8",
      "trace": [
        "Sorted: [1,1,2,5,6,7,10]",
        "[1,7] ✓",
        "[1,2,5] ✓", 
        "[2,6] ✓",
        "[1,1,6] ✓",
        "Skip duplicate 1 after first 1 branch"
      ],
      "output": "[[1,7],[1,2,5],[2,6],[1,1,6]]"
    },
    "example": [
      {
        "num": 1,
        "input": "candidates = [10,1,2,7,6,1,5], target = 8",
        "trace": [
          "[1,7]",
          "[1,2,5]",
          "[2,6]",
          "[1,1,6]"
        ],
        "output": "[[1,7],[1,2,5],[2,6],[1,1,6]]"
      },
      {
        "num": 2,
        "input": "candidates = [2,5,2,1,2], target = 5",
        "trace": [
          "[1,2,2]",
          "[5]"
        ],
        "output": "[[1,2,2],[5]]"
      }
    ]
  },
  "output": "[[1,7],[1,2,5],[2,6],[1,1,6]]",
  "code": {
    "java": `class Solution {
    public List<List<Integer>> combinationSum2(int[] candidates, int target) {
        Arrays.sort(candidates);
        List<List<Integer>> result = new ArrayList<>();
        backtrack(candidates, target, 0, new ArrayList<>(), result);
        return result;
    }
    
    private void backtrack(int[] candidates, int target, int start, 
                          List<Integer> path, List<List<Integer>> result) {
        if (target == 0) {
            result.add(new ArrayList<>(path));
            return;
        }
        if (target < 0) return;
        
        for (int i = start; i < candidates.length; i++) {
            // Skip duplicates
            if (i > start && candidates[i] == candidates[i - 1]) continue;
            
            path.add(candidates[i]);
            backtrack(candidates, target - candidates[i], i + 1, path, result);
            path.remove(path.size() - 1);
        }
    }
}`,
    "python": `class Solution:
    def combinationSum2(self, candidates: List[int], target: int) -> List[List[int]]:
        candidates.sort()
        def backtrack(start, remaining, path):
            if remaining == 0:
                result.append(path[:])
                return
            if remaining < 0:
                return
            
            for i in range(start, len(candidates)):
                # Skip duplicates
                if i > start and candidates[i] == candidates[i - 1]:
                    continue
                path.append(candidates[i])
                backtrack(i + 1, remaining - candidates[i], path)
                path.pop()
        
        result = []
        backtrack(0, target, [])
        return result`,
    "cpp": `class Solution {
public:
    vector<vector<int>> combinationSum2(vector<int>& candidates, int target) {
        sort(candidates.begin(), candidates.end());
        vector<vector<int>> result;
        vector<int> path;
        backtrack(candidates, target, 0, path, result);
        return result;
    }
    
private:
    void backtrack(vector<int>& candidates, int target, int start,
                   vector<int>& path, vector<vector<int>>& result) {
        if (target == 0) {
            result.push_back(path);
            return;
        }
        if (target < 0) return;
        
        for (int i = start; i < candidates.size(); i++) {
            // Skip duplicates
            if (i > start && candidates[i] == candidates[i - 1]) continue;
            
            path.push_back(candidates[i]);
            backtrack(candidates, target - candidates[i], i + 1, path, result);
            path.pop_back();
        }
    }
};`,
    "javascript": `var combinationSum2 = function(candidates, target) {
    candidates.sort((a, b) => a - b);
    const result = [];
    
    function backtrack(start, remaining, path) {
        if (remaining === 0) {
            result.push([...path]);
            return;
        }
        if (remaining < 0) return;
        
        for (let i = start; i < candidates.length; i++) {
            // Skip duplicates
            if (i > start && candidates[i] === candidates[i - 1]) continue;
            
            path.push(candidates[i]);
            backtrack(i + 1, remaining - candidates[i], path);
            path.pop();
        }
    }
    
    backtrack(0, target, []);
    return result;
};`
  }
},{
  "id": 36,
  "title": "First Missing Positive",
  "difficulty": "hard",
  "level": "Hard",
  "companies": [
    "Adobe",
    "Airbnb",
    "Amazon",
    "Apple",
    "Bloomberg",
    "ByteDance",
    "Databricks",
    "Facebook",
    "Google",
    "Grab",
    "Microsoft",
    "Oracle",
    "Pocket Gems",
    "Salesforce",
    "SAP",
    "Uber",
    "Walmart Labs",
    "Wayfair",
    "Wish"
  ],
  "description": "Given an unsorted integer array, find the smallest missing positive integer. Your algorithm should run in O(n) time and use constant extra space.",
  "explanation": {
    "approach": "In-place Array Marking (Cycle Sort)",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "steps": [
      "1. Replace all non-positive numbers (<=0) and numbers > n with n+1",
      "2. Use array indices as 'buckets' for numbers 1 to n",
      "3. For each number, swap it to its correct index position (num-1)",
      "4. First index where nums[i] != i+1 contains the missing positive",
      "5. If all positions correct, return n+1"
    ],
    "example": {
      "input": "nums = [3,4,-1,1]",
      "trace": [
        "Step 1: Replace <=0 and >4: [3,4,4,1]",
        "Step 2: Swap 3 to index 2: [1,4,3,4]",
        "Step 3: Swap 4 to index 3: [1,4,3,4]",
        "Step 4: Check indices: nums[1]=4 != 2 → return 2"
      ],
      "output": "2"
    },
    "example": [
      {
        "num": 1,
        "input": "nums = [1,2,0]",
        "trace": [
          "Replace 0→3: [1,2,3]",
          "Swap 3 to index 2: [1,2,3]",
          "nums[2]=3 != 3 → return 3"
        ],
        "output": "3"
      },
      {
        "num": 2,
        "input": "nums = [3,4,-1,1]",
        "trace": [
          "Replace -1→4: [3,4,4,1]",
          "After swaps: [1,4,3,4]",
          "nums[1]=4 != 2 → return 2"
        ],
        "output": "2"
      },
      {
        "num": 3,
        "input": "nums = [7,8,9,11,12]",
        "trace": [
          "All >5 → replace with 6: [6,6,6,6,6]",
          "All nums[i] != i+1 → return 1"
        ],
        "output": "1"
      }
    ]
  },
  "output": "2",
  "code": {
    "java": `class Solution {
    public int firstMissingPositive(int[] nums) {
        int n = nums.length;
        
        // Step 1: Replace non-positive and out-of-range with n+1
        for (int i = 0; i < n; i++) {
            if (nums[i] <= 0 || nums[i] > n) {
                nums[i] = n + 1;
            }
        }
        
        // Step 2: Mark presence by placing numbers at index (num-1)
        for (int i = 0; i < n; i++) {
            int num = Math.abs(nums[i]);
            if (num <= n) {
                nums[num - 1] = -Math.abs(nums[num - 1]);
            }
        }
        
        // Step 3: First positive index + 1 is answer
        for (int i = 0; i < n; i++) {
            if (nums[i] > 0) {
                return i + 1;
            }
        }
        return n + 1;
    }
}`,
    "python": `class Solution:
    def firstMissingPositive(self, nums: List[int]) -> int:
        n = len(nums)
        
        # Step 1: Replace non-positive and out-of-range with n+1
        for i in range(n):
            if nums[i] <= 0 or nums[i] > n:
                nums[i] = n + 1
        
        # Step 2: Mark presence using negative marking
        for i in range(n):
            num = abs(nums[i])
            if num <= n:
                nums[num - 1] = -abs(nums[num - 1])
        
        # Step 3: First positive index + 1 is answer
        for i in range(n):
            if nums[i] > 0:
                return i + 1
        return n + 1`,
    "cpp": `class Solution {
public:
    int firstMissingPositive(vector<int>& nums) {
        int n = nums.size();
        
        // Step 1: Replace non-positive and out-of-range with n+1
        for (int i = 0; i < n; i++) {
            if (nums[i] <= 0 || nums[i] > n) {
                nums[i] = n + 1;
            }
        }
        
        // Step 2: Mark presence using negative marking
        for (int i = 0; i < n; i++) {
            int num = abs(nums[i]);
            if (num <= n) {
                nums[num - 1] = -abs(nums[num - 1]);
            }
        }
        
        // Step 3: First positive index + 1 is answer
        for (int i = 0; i < n; i++) {
            if (nums[i] > 0) {
                return i + 1;
            }
        }
        return n + 1;
    }
};`,
    "javascript": `var firstMissingPositive = function(nums) {
    const n = nums.length;
    
    // Step 1: Replace non-positive and out-of-range with n+1
    for (let i = 0; i < n; i++) {
        if (nums[i] <= 0 || nums[i] > n) {
            nums[i] = n + 1;
        }
    }
    
    // Step 2: Mark presence using negative marking
    for (let i = 0; i < n; i++) {
        const num = Math.abs(nums[i]);
        if (num <= n) {
            nums[num - 1] = -Math.abs(nums[num - 1]);
        }
    }
    
    // Step 3: First positive index + 1 is answer
    for (let i = 0; i < n; i++) {
        if (nums[i] > 0) {
            return i + 1;
        }
    }
    return n + 1;
};`
  }
},{
  "id": 37,
  "title": "Multiply Strings",
  "difficulty": "medium",
  "level": "Medium",
  "companies": [
    "Amazon",
    "Apple",
    "Expedia",
    "Facebook",
    "Google",
    "Houzz",
    "Huawei",
    "Mathworks",
    "Microsoft",
    "Oracle",
    "Redfin",
    "Tencent",
    "Twitter",
    "Uber",
    "Walmart Labs",
    "Zillow"
  ],
  "description": "Given two non-negative integers num1 and num2 represented as strings, return the product of num1 and num2, also represented as a string. You must not use any built-in BigInteger library or convert the inputs to integer directly.",
  "explanation": {
    "approach": "Grade School Multiplication Simulation",
    "timeComplexity": "O(m * n) where m, n are lengths of input strings",
    "spaceComplexity": "O(m + n)",
    "steps": [
      "1. Create result array of size m+n to store partial products",
      "2. Iterate through each digit of num1 and num2 from right to left",
      "3. For digits num1[i] * num2[j], add to result[i+j+1]",
      "4. Handle carry propagation from right to left",
      "5. Convert result array to string, remove leading zeros"
    ],
    "example": {
      "input": "num1 = \"123\", num2 = \"456\"",
      "trace": [
        "123 * 6 = 738 (positions 3,2,1)",
        "123 * 50 = 6150 (positions 4,3,2 shifted)",
        "123 * 400 = 49200 (positions 5,4,3 shifted)",
        "Add: 738 + 6150 + 49200 = 56088"
      ],
      "output": "\"56088\""
    },
    "example": [
      {
        "num": 1,
        "input": "num1 = \"2\", num2 = \"3\"",
        "trace": [
          "2 * 3 = 6"
        ],
        "output": "\"6\""
      },
      {
        "num": 2,
        "input": "num1 = \"123\", num2 = \"456\"",
        "trace": [
          "123 * 6 = 738",
          "123 * 50 = 6150", 
          "123 * 400 = 49200",
          "Total = 56088"
        ],
        "output": "\"56088\""
      },
      {
        "num": 3,
        "input": "num1 = \"99\", num2 = \"99\"",
        "trace": [
          "99 * 9 = 891",
          "99 * 90 = 8910",
          "Total = 9801"
        ],
        "output": "\"9801\""
      },
      {
        "num": 4,
        "input": "num1 = \"0\", num2 = \"123\"",
        "trace": [
          "0 * anything = 0"
        ],
        "output": "\"0\""
      },
      {
        "num": 5,
        "input": "num1 = \"913\", num2 = \"25\"",
        "trace": [
          "913 * 5 = 4565",
          "913 * 20 = 18260",
          "Total = 22825"
        ],
        "output": "\"22825\""
      }
    ]
  },
  "output": "\"56088\"",
  "code": {
    "java": `class Solution {
    public String multiply(String num1, String num2) {
        if (num1.equals("0") || num2.equals("0")) return "0";
        
        int m = num1.length(), n = num2.length();
        int[] result = new int[m + n];
        
        for (int i = m - 1; i >= 0; i--) {
            for (int j = n - 1; j >= 0; j--) {
                int mult = (num1.charAt(i) - '0') * (num2.charAt(j) - '0');
                int p1 = i + j, p2 = i + j + 1;
                int sum = mult + result[p2];
                result[p1] += sum / 10;
                result[p2] = sum % 10;
            }
        }
        
        // Propagate carry
        for (int i = m + n - 1; i > 0; i--) {
            if (result[i] >= 10) {
                result[i - 1] += result[i] / 10;
                result[i] %= 10;
            }
        }
        
        // Build string, skip leading zeros
        int start = result[0] == 0 ? 1 : 0;
        StringBuilder sb = new StringBuilder();
        for (int i = start; i < m + n; i++) {
            sb.append(result[i]);
        }
        return sb.toString();
    }
}`,
    "python": `class Solution:
    def multiply(self, num1: str, num2: str) -> str:
        if num1 == "0" or num2 == "0":
            return "0"
        
        m, n = len(num1), len(num2)
        result = [0] * (m + n)
        
        for i in range(m - 1, -1, -1):
            for j in range(n - 1, -1, -1):
                mult = int(num1[i]) * int(num2[j])
                p1, p2 = i + j, i + j + 1
                total = mult + result[p2]
                result[p1] += total // 10
                result[p2] = total % 10
        
        # Build result string
        i = 0
        while i < m + n - 1 and result[i] == 0:
            i += 1
        return ''.join(map(str, result[i:]))`,
    "cpp": `class Solution {
public:
    string multiply(string num1, string num2) {
        if (num1 == "0" || num2 == "0") return "0";
        
        int m = num1.size(), n = num2.size();
        vector<int> result(m + n, 0);
        
        for (int i = m - 1; i >= 0; i--) {
            for (int j = n - 1; j >= 0; j--) {
                int mult = (num1[i] - '0') * (num2[j] - '0');
                int p1 = i + j, p2 = i + j + 1;
                int sum = mult + result[p2];
                result[p1] += sum / 10;
                result[p2] = sum % 10;
            }
        }
        
        // Skip leading zeros
        size_t startpos = result[0] == 0 ? 1 : 0;
        string res;
        for (size_t i = startpos; i < result.size(); i++) {
            res += std::to_string(result[i]);
        }
        return res;
    }
};`,
    "javascript": `var multiply = function(num1, num2) {
    if (num1 === "0" || num2 === "0") return "0";
    
    const m = num1.length, n = num2.length;
    const result = new Array(m + n).fill(0);
    
    for (let i = m - 1; i >= 0; i--) {
        for (let j = n - 1; j >= 0; j--) {
            const mult = parseInt(num1[i]) * parseInt(num2[j]);
            const p1 = i + j, p2 = i + j + 1;
            const total = mult + result[p2];
            result[p1] += Math.floor(total / 10);
            result[p2] = total % 10;
        }
    }
    
    // Skip leading zeros
    let i = 0;
    while (i < m + n - 1 && result[i] === 0) i++;
    
    return result.slice(i).join('');
};`
  }
},{
  "id": 39,
  "title": "Jump Game II",
  "difficulty": "hard",
  "level": "Hard",
  "companies": [
    "Adobe",
    "Alibaba",
    "Amazon",
    "Apple",
    "Facebook",
    "Goldman Sachs",
    "Google",
    "Huawei",
    "Microsoft",
    "Nutanix",
    "Oracle",
    "Uber"
  ],
  "description": "Given an array of non-negative integers, you are initially positioned at the first index of the array. Each element in the array represents your maximum jump length at that position. Your goal is to reach the last index in the minimum number of jumps.",
  "explanation": {
    "approach": "Greedy Algorithm (Current End + Farthest Reach)",
    "timeComplexity": "O(n) where n is the length of nums",
    "spaceComplexity": "O(1)",
    "steps": [
      "1. Initialize jumps = 0, currentEnd = 0, farthest = 0",
      "2. Iterate i from 0 to n-2:",
      "3.   Update farthest = max(farthest, i + nums[i])",
      "4.   If i == currentEnd, increment jumps and set currentEnd = farthest",
      "5. Return jumps when currentEnd >= n-1"
    ],
    "example": {
      "input": "nums = [2,3,1,1,4]",
      "trace": [
        "i=0: farthest=3, currentEnd=2, jumps=1",
        "i=1: farthest=4",
        "i=2: i==currentEnd, jumps=2, currentEnd=4 ✓"
      ],
      "output": "2"
    },
    "example": [
      {
        "num": 1,
        "input": "nums = [2,3,0,1,4]",
        "trace": [
          "i=0: farthest=3, currentEnd=2, jumps=1",
          "i=1: farthest=4",
          "i=2: i==currentEnd, jumps=2, currentEnd=4"
        ],
        "output": "2"
      },
      {
        "num": 2,
        "input": "nums = [1,2,1,1,4]",
        "trace": [
          "i=0: farthest=1, currentEnd=1, jumps=1",
          "i=1: farthest=3, currentEnd=3, jumps=2",
          "i=3: currentEnd=4, jumps=3"
        ],
        "output": "3"
      },
      {
        "num": 3,
        "input": "nums = [5,1,1,1,1,1]",
        "trace": [
          "i=0: farthest=5, currentEnd=5, jumps=1 (reached end)"
        ],
        "output": "1"
      },
      {
        "num": 4,
        "input": "nums = [2,3,1]",
        "trace": [
          "i=0: farthest=3, currentEnd=2, jumps=1",
          "i=1: farthest=4, i==currentEnd, jumps=2"
        ],
        "output": "2"
      },
      {
        "num": 5,
        "input": "nums = [1,1,1,1]",
        "trace": [
          "Each position requires 1 jump forward"
        ],
        "output": "3"
      },
      {
        "num": 6,
        "input": "nums = [4,1,1,3,1,1,1]",
        "trace": [
          "First jump from 0 covers entire array"
        ],
        "output": "1"
      },
      {
        "num": 7,
        "input": "nums = [1]",
        "trace": [
          "Already at end, no jumps needed"
        ],
        "output": "0"
      },
      {
        "num": 8,
        "input": "nums = [0]",
        "trace": [
          "Single element at end"
        ],
        "output": "0"
      }
    ]
  },
  "output": "2",
  "code": {
    "java": `class Solution {
    public int jump(int[] nums) {
        int n = nums.length;
        int jumps = 0, currentEnd = 0, farthest = 0;
        
        for (int i = 0; i < n - 1; i++) {
            farthest = Math.max(farthest, i + nums[i]);
            if (i == currentEnd) {
                jumps++;
                currentEnd = farthest;
            }
        }
        return jumps;
    }
}`,
    "python": `class Solution:
    def jump(self, nums: List[int]) -> int:
        n = len(nums)
        jumps = currentEnd = farthest = 0
        
        for i in range(n - 1):
            farthest = max(farthest, i + nums[i])
            if i == currentEnd:
                jumps += 1
                currentEnd = farthest
        return jumps`,
    "cpp": `class Solution {
public:
    int jump(vector<int>& nums) {
        int n = nums.size();
        int jumps = 0, currentEnd = 0, farthest = 0;
        
        for (int i = 0; i < n - 1; i++) {
            farthest = max(farthest, i + nums[i]);
            if (i == currentEnd) {
                jumps++;
                currentEnd = farthest;
            }
        }
        return jumps;
    }
};`,
    "javascript": `var jump = function(nums) {
    const n = nums.length;
    let jumps = 0, currentEnd = 0, farthest = 0;
    
    for (let i = 0; i < n - 1; i++) {
        farthest = Math.max(farthest, i + nums[i]);
        if (i === currentEnd) {
            jumps++;
            currentEnd = farthest;
        }
    }
    return jumps;
};`
  }
},{
  "id": 40,
  "title": "Permutations",
  "difficulty": "medium",
  "level": "Medium",
  "companies": [
    "Adobe",
    "Amazon",
    "Apple",
    "Atlassian",
    "Bloomberg",
    "Cisco",
    "eBay",
    "Facebook",
    "Garena",
    "GoDaddy",
    "Goldman Sachs",
    "Google",
    "LinkedIn",
    "Microsoft",
    "NetEase",
    "Oracle",
    "Paypal",
    "Salesforce",
    "Uber",
    "VMware",
    "Walmart Labs",
    "Yahoo"
  ],
  "description": "Given a collection of distinct integers, return all possible permutations.",
  "explanation": {
    "approach": "Backtracking (DFS with Used Tracking)",
    "timeComplexity": "O(n * n!) where n is length of nums",
    "spaceComplexity": "O(n!) for storing all permutations + O(n) recursion stack",
    "steps": [
      "1. Use backtracking to build permutations incrementally",
      "2. Track used elements with boolean array to avoid duplicates",
      "3. For each position, try all unused numbers",
      "4. When length == n, add current permutation to result",
      "5. Backtrack by marking element as unused after recursion"
    ],
    "example": {
      "input": "nums = [1,2,3]",
      "trace": [
        "Start with empty perm, try 1→[1], recurse",
        "From [1] try 2→[1,2], then 3→[1,2,3] ✓",
        "Backtrack, from [1] try 3→[1,3,2] ✓",
        "Continue for all 6 permutations"
      ],
      "output": "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]"
    },
    "example": [
      {
        "num": 1,
        "input": "nums = [0,1]",
        "trace": [
          "Permutations: [0,1] and [1,0]"
        ],
        "output": "[[0,1],[1,0]]"
      },
      {
        "num": 2,
        "input": "nums = [1]",
        "trace": [
          "Single element permutation"
        ],
        "output": "[[1]]"
      },
      {
        "num": 3,
        "input": "nums = [1,2,3,4]",
        "trace": [
          "Generates all 24 permutations (4!)"
        ],
        "output": "[[1,2,3,4],[1,2,4,3],[1,3,2,4],... (24 total)]"
      },
      {
        "num": 4,
        "input": "nums = []",
        "trace": [
          "Empty array returns empty list"
        ],
        "output": "[]"
      },
      {
        "num": 5,
        "input": "nums = [5,4,6]",
        "trace": [
          "All 6 permutations of [5,4,6]"
        ],
        "output": "[[5,4,6],[5,6,4],[4,5,6],[4,6,5],[6,5,4],[6,4,5]]"
      },
      {
        "num": 6,
        "input": "nums = [1,3,0,2]",
        "trace": [
          "All 24 permutations including 0"
        ],
        "output": "[[1,3,0,2],[1,3,2,0],[1,0,3,2],... (24 total)]"
      },
      {
        "num": 7,
        "input": "nums = [-1,1,0]",
        "trace": [
          "Handles negative numbers, all 6 permutations"
        ],
        "output": "[[-1,1,0],[-1,0,1],[1,-1,0],[1,0,-1],[0,-1,1],[0,1,-1]]"
      },
      {
        "num": 8,
        "input": "nums = [10]",
        "trace": [
          "Single large number permutation"
        ],
        "output": "[[10]]"
      }
    ]
  },
  "output": "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]",
  "code": {
    "java": `class Solution {
    public List<List<Integer>> permute(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        List<Integer> current = new ArrayList<>();
        boolean[] used = new boolean[nums.length];
        backtrack(nums, current, used, result);
        return result;
    }
    
    private void backtrack(int[] nums, List<Integer> current, boolean[] used, List<List<Integer>> result) {
        if (current.size() == nums.length) {
            result.add(new ArrayList<>(current));
            return;
        }
        
        for (int i = 0; i < nums.length; i++) {
            if (!used[i]) {
                used[i] = true;
                current.add(nums[i]);
                backtrack(nums, current, used, result);
                current.remove(current.size() - 1);
                used[i] = false;
            }
        }
    }
}`,
    "python": `class Solution:
    def permute(self, nums: List[int]) -> List[List[int]]:
        def backtrack(current, used):
            if len(current) == len(nums):
                result.append(current[:])
                return
            
            for i in range(len(nums)):
                if not used[i]:
                    used[i] = True
                    current.append(nums[i])
                    backtrack(current, used)
                    current.pop()
                    used[i] = False
        
        result = []
        backtrack([], [False] * len(nums))
        return result`,
    "cpp": `class Solution {
public:
    vector<vector<int>> permute(vector<int>& nums) {
        vector<vector<int>> result;
        vector<int> current;
        vector<bool> used(nums.size(), false);
        backtrack(nums, current, used, result);
        return result;
    }
    
private:
    void backtrack(vector<int>& nums, vector<int>& current, 
                   vector<bool>& used, vector<vector<int>>& result) {
        if (current.size() == nums.size()) {
            result.push_back(current);
            return;
        }
        
        for (int i = 0; i < nums.size(); i++) {
            if (!used[i]) {
                used[i] = true;
                current.push_back(nums[i]);
                backtrack(nums, current, used, result);
                current.pop_back();
                used[i] = false;
            }
        }
    }
};`,
    "javascript": `var permute = function(nums) {
    const result = [];
    const current = [];
    const used = new Array(nums.length).fill(false);
    
    function backtrack() {
        if (current.length === nums.length) {
            result.push([...current]);
            return;
        }
        
        for (let i = 0; i < nums.length; i++) {
            if (!used[i]) {
                used[i] = true;
                current.push(nums[i]);
                backtrack();
                current.pop();
                used[i] = false;
            }
        }
    }
    
    backtrack();
    return result;
};`
  }
}
,{
  "id": 41,
  "title": "Permutations II",
  "difficulty": "medium",
  "level": "Medium",
  "companies": [
    "Adobe",
    "Amazon",
    "Bloomberg",
    "Facebook",
    "LinkedIn",
    "Microsoft",
    "Uber",
    "VMware"
  ],
  "description": "Given a collection of numbers that might contain duplicates, return all possible unique permutations.",
  "explanation": {
    "approach": "Backtracking (Sort + Skip Duplicates)",
    "timeComplexity": "O(n * n!) where n is length of nums",
    "spaceComplexity": "O(n!) for storing permutations + O(n) recursion stack",
    "steps": [
      "1. Sort nums to group duplicates together",
      "2. Use backtracking with used array to track elements",
      "3. Skip duplicate numbers at same recursion level",
      "4. When picking next number, skip if it's same as previous AND previous not used",
      "5. Add permutation to result when length == n"
    ],
    "example": {
      "input": "nums = [1,1,2]",
      "trace": [
        "Sort: [1,1,2]",
        "Pick first 1 → [1], recurse",
        "Pick second 1 → [1,1], pick 2 → [1,1,2] ✓",
        "Pick first 1 → [1], pick 2 → [1,2], pick 1 → [1,2,1] ✓",
        "Skip duplicate 1 (same as previous, prev used=false)",
        "Pick 2 → [2], pick 1 → [2,1], pick 1 → [2,1,1] ✓"
      ],
      "output": "[[1,1,2],[1,2,1],[2,1,1]]"
    },
    "example": [
      {
        "num": 1,
        "input": "nums = [1,2,3]",
        "trace": [
          "No duplicates, generates all 6 permutations"
        ],
        "output": "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]"
      },
      {
        "num": 2,
        "input": "nums = [1]",
        "trace": [
          "Single element"
        ],
        "output": "[[1]]"
      },
      {
        "num": 3,
        "input": "nums = [3,3,0,3]",
        "trace": [
          "Sort: [0,3,3,3], generates unique perms with three 3's"
        ],
        "output": "[[0,3,3,3],[3,0,3,3],[3,3,0,3],[3,3,3,0]]"
      },
      {
        "num": 4,
        "input": "nums = [1,1,1,1]",
        "trace": [
          "All identical, only 1 unique permutation"
        ],
        "output": "[[1,1,1,1]]"
      },
      {
        "num": 5,
        "input": "nums = [1,2,2]",
        "trace": [
          "Sort: [1,2,2], skip duplicate 2's appropriately"
        ],
        "output": "[[1,2,2],[2,1,2],[2,2,1]]"
      },
      {
        "num": 6,
        "input": "nums = []",
        "trace": [
          "Empty array returns empty list"
        ],
        "output": "[]"
      },
      {
        "num": 7,
        "input": "nums = [2,2,2,1]",
        "trace": [
          "Sort: [1,2,2,2], handles three identical 2's"
        ],
        "output": "[[1,2,2,2],[2,1,2,2],[2,2,1,2],[2,2,2,1]]"
      },
      {
        "num": 8,
        "input": "nums = [-1,1,1,-1]",
        "trace": [
          "Sort: [-1,-1,1,1], handles negative duplicates"
        ],
        "output": "[[-1,-1,1,1],[-1,1,-1,1],[-1,1,1,-1],[1,-1,-1,1],[1,-1,1,-1],[1,1,-1,-1]]"
      }
    ]
  },
  "output": "[[1,1,2],[1,2,1],[2,1,1]]",
  "code": {
    "java": `class Solution {
    public List<List<Integer>> permuteUnique(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> result = new ArrayList<>();
        List<Integer> current = new ArrayList<>();
        boolean[] used = new boolean[nums.length];
        backtrack(nums, current, used, result);
        return result;
    }
    
    private void backtrack(int[] nums, List<Integer> current, boolean[] used, List<List<Integer>> result) {
        if (current.size() == nums.length) {
            result.add(new ArrayList<>(current));
            return;
        }
        
        for (int i = 0; i < nums.length; i++) {
            if (used[i]) continue;
            
            // Skip duplicates: if same as previous and previous not used
            if (i > 0 && nums[i] == nums[i - 1] && !used[i - 1]) continue;
            
            used[i] = true;
            current.add(nums[i]);
            backtrack(nums, current, used, result);
            current.remove(current.size() - 1);
            used[i] = false;
        }
    }
}`,
    "python": `class Solution:
    def permuteUnique(self, nums: List[int]) -> List[List[int]]:
        nums.sort()
        result = []
        current = []
        used = [False] * len(nums)
        
        def backtrack():
            if len(current) == len(nums):
                result.append(current[:])
                return
            
            for i in range(len(nums)):
                if used[i]:
                    continue
                # Skip duplicates
                if i > 0 and nums[i] == nums[i - 1] and not used[i - 1]:
                    continue
                
                used[i] = True
                current.append(nums[i])
                backtrack()
                current.pop()
                used[i] = False
        
        backtrack()
        return result`,
    "cpp": `class Solution {
public:
    vector<vector<int>> permuteUnique(vector<int>& nums) {
        sort(nums.begin(), nums.end());
        vector<vector<int>> result;
        vector<int> current;
        vector<bool> used(nums.size(), false);
        backtrack(nums, current, used, result);
        return result;
    }
    
private:
    void backtrack(vector<int>& nums, vector<int>& current, 
                   vector<bool>& used, vector<vector<int>>& result) {
        if (current.size() == nums.size()) {
            result.push_back(current);
            return;
        }
        
        for (int i = 0; i < nums.size(); i++) {
            if (used[i]) continue;
            
            // Skip duplicates
            if (i > 0 && nums[i] == nums[i - 1] && !used[i - 1]) continue;
            
            used[i] = true;
            current.push_back(nums[i]);
            backtrack(nums, current, used, result);
            current.pop_back();
            used[i] = false;
        }
    }
};`,
    "javascript": `var permuteUnique = function(nums) {
    nums.sort((a, b) => a - b);
    const result = [];
    const current = [];
    const used = new Array(nums.length).fill(false);
    
    function backtrack() {
        if (current.length === nums.length) {
            result.push([...current]);
            return;
        }
        
        for (let i = 0; i < nums.length; i++) {
            if (used[i]) continue;
            
            // Skip duplicates
            if (i > 0 && nums[i] === nums[i - 1] && !used[i - 1]) continue;
            
            used[i] = true;
            current.push(nums[i]);
            backtrack();
            current.pop();
            used[i] = false;
        }
    }
    
    backtrack();
    return result;
};`
  }
}
]
