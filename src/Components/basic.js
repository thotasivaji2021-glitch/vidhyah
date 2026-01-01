export const basicSumsData = [
  {
    id: 1,
    title: "Print First N Natural Numbers",
    difficulty: "easy",
    level: "Easy",
    companies: ["TCS", "Infosys"],
    description: `Print numbers from 1 to N using a loop.\n\nInput: N = 5\nOutput:\n1\n2\n3\n4\n5`,
    explanation: `Step 1: Read input N\nStep 2: Loop from 1 to N inclusive\nStep 3: Print each number on new line`,
    output: `1\n2\n3\n4\n5`,
    image: "",
    code: {
      java: `public class NaturalNumbers {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 5;\n` +
            `    for(int i = 1; i <= n; i++) {\n` +
            `      System.out.println(i);\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_natural_numbers(n):\n` +
              `  for i in range(1, n+1):\n` +
              `    print(i)\n` +
              `\nprint_natural_numbers(5)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 5;\n` +
           `  for(int i = 1; i <= n; i++) {\n` +
           `    cout << i << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 2,
    title: "Print First N Even Numbers",
    difficulty: "easy",
    level: "Easy",
    companies: ["Wipro", "HCL"],
    description: `Print only even numbers from 1 to N.\n\nInput: N = 10\nOutput:\n2\n4\n6\n8\n10`,
    explanation: `Step 1: Loop from 1 to N\nStep 2: Check if number % 2 == 0\nStep 3: Print even numbers only`,
    output: `2\n4\n6\n8\n10`,
    image: "",
    code: {
      java: `public class EvenNumbers {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 10;\n` +
            `    for(int i = 1; i <= n; i++) {\n` +
            `      if(i % 2 == 0) {\n` +
            `        System.out.println(i);\n` +
            `      }\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_even_numbers(n):\n` +
              `  for i in range(1, n+1):\n` +
              `    if i % 2 == 0:\n` +
              `      print(i)\n` +
              `\nprint_even_numbers(10)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 10;\n` +
           `  for(int i = 1; i <= n; i++) {\n` +
           `    if(i % 2 == 0) {\n` +
           `      cout << i << endl;\n` +
           `    }\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 3,
    title: "Print First N Odd Numbers",
    difficulty: "easy",
    level: "Easy",
    companies: ["Cognizant", "Capgemini"],
    description: `Print only odd numbers from 1 to N.\n\nInput: N = 10\nOutput:\n1\n3\n5\n7\n9`,
    explanation: `Step 1: Loop from 1 to N\nStep 2: Check if number % 2 != 0\nStep 3: Print odd numbers only`,
    output: `1\n3\n5\n7\n9`,
    image: "",
    code: {
      java: `public class OddNumbers {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 10;\n` +
            `    for(int i = 1; i <= n; i++) {\n` +
            `      if(i % 2 != 0) {\n` +
            `        System.out.println(i);\n` +
            `      }\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_odd_numbers(n):\n` +
              `  for i in range(1, n+1):\n` +
              `    if i % 2 != 0:\n` +
              `      print(i)\n` +
              `\nprint_odd_numbers(10)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 10;\n` +
           `  for(int i = 1; i <= n; i++) {\n` +
           `    if(i % 2 != 0) {\n` +
           `      cout << i << endl;\n` +
           `    }\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 4,
    title: "Sum of First N Natural Numbers",
    difficulty: "easy",
    level: "Easy",
    companies: ["TCS", "Infosys"],
    description: `Input N, output sum 1 + 2 + … + N.\n\nInput: N = 5\nOutput: 15`,
    explanation: `Step 1: Initialize sum = 0\nStep 2: Loop from 1 to N, add i to sum\nStep 3: Print final sum`,
    output: `15`,
    image: "",
    code: {
      java: `public class NaturalSum {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 5;\n` +
            `    int sum = 0;\n` +
            `    for(int i = 1; i <= n; i++) {\n` +
            `      sum += i;\n` +
            `    }\n` +
            `    System.out.println(sum);\n` +
            `  }\n` +
            `}`,
      python: `def sum_natural_numbers(n):\n` +
              `  sum_val = 0\n` +
              `  for i in range(1, n+1):\n` +
              `    sum_val += i\n` +
              `  print(sum_val)\n` +
              `\nsum_natural_numbers(5)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 5;\n` +
           `  int sum = 0;\n` +
           `  for(int i = 1; i <= n; i++) {\n` +
           `    sum += i;\n` +
           `  }\n` +
           `  cout << sum << endl;\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 5,
    title: "Sum of First N Even Numbers",
    difficulty: "easy",
    level: "Easy",
    companies: ["Wipro", "Accenture"],
    description: `Sum of even numbers from 1 to N.\n\nInput: N = 10\nOutput: 30 (2+4+6+8+10)`,
    explanation: `Step 1: Initialize sum = 0\nStep 2: Loop and add only even numbers\nStep 3: Print total even sum`,
    output: `30`,
    image: "",
    code: {
      java: `public class EvenSum {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 10;\n` +
            `    int sum = 0;\n` +
            `    for(int i = 2; i <= n; i += 2) {\n` +
            `      sum += i;\n` +
            `    }\n` +
            `    System.out.println(sum);\n` +
            `  }\n` +
            `}`,
      python: `def sum_even_numbers(n):\n` +
              `  sum_val = 0\n` +
              `  for i in range(2, n+1, 2):\n` +
              `    sum_val += i\n` +
              `  print(sum_val)\n` +
              `\nsum_even_numbers(10)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 10;\n` +
           `  int sum = 0;\n` +
           `  for(int i = 2; i <= n; i += 2) {\n` +
           `    sum += i;\n` +
           `  }\n` +
           `  cout << sum << endl;\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 6,
    title: "Sum of First N Odd Numbers",
    difficulty: "easy",
    level: "Easy",
    companies: ["HCL", "Capgemini"],
    description: `Sum of odd numbers from 1 to N.\n\nInput: N = 10\nOutput: 25 (1+3+5+7+9)`,
    explanation: `Step 1: Initialize sum = 0\nStep 2: Loop and add only odd numbers\nStep 3: Print total odd sum`,
    output: `25`,
    image: "",
    code: {
      java: `public class OddSum {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 10;\n` +
            `    int sum = 0;\n` +
            `    for(int i = 1; i <= n; i += 2) {\n` +
            `      sum += i;\n` +
            `    }\n` +
            `    System.out.println(sum);\n` +
            `  }\n` +
            `}`,
      python: `def sum_odd_numbers(n):\n` +
              `  sum_val = 0\n` +
              `  for i in range(1, n+1, 2):\n` +
              `    sum_val += i\n` +
              `  print(sum_val)\n` +
              `\nsum_odd_numbers(10)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 10;\n` +
           `  int sum = 0;\n` +
           `  for(int i = 1; i <= n; i += 2) {\n` +
           `    sum += i;\n` +
           `  }\n` +
           `  cout << sum << endl;\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 7,
    title: "Check Even or Odd",
    difficulty: "easy",
    level: "Easy",
    companies: ["TCS", "Infosys"],
    description: `Input N → output "Even" or "Odd".\n\nInput: 4 → Output: Even\nInput: 7 → Output: Odd`,
    explanation: `Step 1: Read number N\nStep 2: Check N % 2 == 0\nStep 3: Print "Even" or "Odd"`,
    output: `Even`,
    image: "",
    code: {
      java: `public class EvenOdd {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 4;\n` +
            `    if(n % 2 == 0) {\n` +
            `      System.out.println("Even");\n` +
            `    } else {\n` +
            `      System.out.println("Odd");\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def check_even_odd(n):\n` +
              `  if n % 2 == 0:\n` +
              `    print("Even")\n` +
              `  else:\n` +
              `    print("Odd")\n` +
              `\ncheck_even_odd(4)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 4;\n` +
           `  if(n % 2 == 0) {\n` +
           `    cout << "Even" << endl;\n` +
           `  } else {\n` +
           `    cout << "Odd" << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 8,
    title: "Largest of Two Numbers",
    difficulty: "easy",
    level: "Easy",
    companies: ["Wipro", "Cognizant"],
    description: `Find largest between two numbers.\n\nInput: 10, 25 → Output: 25`,
    explanation: `Step 1: Read two numbers a, b\nStep 2: Compare a > b\nStep 3: Print larger number`,
    output: `25`,
    image: "",
    code: {
      java: `public class LargestTwo {\n` +
            `  public static void main(String[] args) {\n` +
            `    int a = 10, b = 25;\n` +
            `    if(a > b) {\n` +
            `      System.out.println(a);\n` +
            `    } else {\n` +
            `      System.out.println(b);\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def largest_two(a, b):\n` +
              `  print(max(a, b))\n` +
              `\nlargest_two(10, 25)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int a = 10, b = 25;\n` +
           `  if(a > b) {\n` +
           `    cout << a << endl;\n` +
           `  } else {\n` +
           `    cout << b << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
   // CONTINUING basicCodingData FROM ID 9-30
  {
    id: 9,
    title: "Largest of Three Numbers",
    difficulty: "easy",
    level: "Easy",
    companies: ["TCS", "Accenture"],
    description: `Find largest among three numbers.\n\nInput: 10, 25, 15 → Output: 25`,
    explanation: `Step 1: Read three numbers a, b, c\nStep 2: Compare using nested if or ternary\nStep 3: Print largest number`,
    output: `25`,
    image: "",
    code: {
      java: `public class LargestThree {\n` +
            `  public static void main(String[] args) {\n` +
            `    int a = 10, b = 25, c = 15;\n` +
            `    int largest = a > b ? (a > c ? a : c) : (b > c ? b : c);\n` +
            `    System.out.println(largest);\n` +
            `  }\n` +
            `}`,
      python: `def largest_three(a, b, c):\n` +
              `  print(max(a, b, c))\n` +
              `\nlargest_three(10, 25, 15)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int a = 10, b = 25, c = 15;\n` +
           `  int largest = (a > b && a > c) ? a : (b > c ? b : c);\n` +
           `  cout << largest << endl;\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 10,
    title: "Check Positive Negative Zero",
    difficulty: "easy",
    level: "Easy",
    companies: ["Infosys", "Wipro"],
    description: `Check whether number is positive, negative or zero.\n\nInput: -5 → Output: Negative`,
    explanation: `Step 1: Read number N\nStep 2: Check N > 0, N < 0, N == 0\nStep 3: Print appropriate message`,
    output: `Negative`,
    image: "",
    code: {
      java: `public class NumberSign {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = -5;\n` +
            `    if(n > 0) {\n` +
            `      System.out.println("Positive");\n` +
            `    } else if(n < 0) {\n` +
            `      System.out.println("Negative");\n` +
            `    } else {\n` +
            `      System.out.println("Zero");\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def check_sign(n):\n` +
              `  if n > 0:\n` +
              `    print("Positive")\n` +
              `  elif n < 0:\n` +
              `    print("Negative")\n` +
              `  else:\n` +
              `    print("Zero")\n` +
              `\ncheck_sign(-5)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = -5;\n` +
           `  if(n > 0) {\n` +
           `    cout << "Positive" << endl;\n` +
           `  } else if(n < 0) {\n` +
           `    cout << "Negative" << endl;\n` +
           `  } else {\n` +
           `    cout << "Zero" << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 11,
    title: "Check Prime Number",
    difficulty: "medium",
    level: "Medium",
    companies: ["Amazon", "Google"],
    description: `Check whether number is prime or not.\n\nInput: 17 → Output: Prime`,
    explanation: `Step 1: Check divisibility from 2 to sqrt(N)\nStep 2: If no divisors found, it's prime\nStep 3: Print "Prime" or "Not Prime"`,
    output: `Prime`,
    image: "",
    code: {
      java: `public class PrimeCheck {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 17;\n` +
            `    boolean isPrime = true;\n` +
            `    if(n <= 1) isPrime = false;\n` +
            `    for(int i = 2; i*i <= n; i++) {\n` +
            `      if(n % i == 0) {\n` +
            `        isPrime = false;\n` +
            `        break;\n` +
            `      }\n` +
            `    }\n` +
            `    System.out.println(isPrime ? "Prime" : "Not Prime");\n` +
            `  }\n` +
            `}`,
      python: `def is_prime(n):\n` +
              `  if n <= 1:\n` +
              `    return False\n` +
              `  for i in range(2, int(n**0.5) + 1):\n` +
              `    if n % i == 0:\n` +
              `      return False\n` +
              `  return True\n` +
              `\nprint("Prime" if is_prime(17) else "Not Prime")`,
      cpp: `#include <iostream>\n` +
           `#include <cmath>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 17;\n` +
           `  bool isPrime = true;\n` +
           `  if(n <= 1) isPrime = false;\n` +
           `  for(int i = 2; i <= sqrt(n); i++) {\n` +
           `    if(n % i == 0) {\n` +
           `      isPrime = false;\n` +
           `      break;\n` +
           `    }\n` +
           `  }\n` +
           `  cout << (isPrime ? "Prime" : "Not Prime") << endl;\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 12,
    title: "Print All Primes 1 to N",
    difficulty: "medium",
    level: "Medium",
    companies: ["Microsoft", "TCS"],
    description: `Print all prime numbers from 1 to N.\n\nInput: N = 20\nOutput:\n2\n3\n5\n7\n11\n13\n17\n19`,
    explanation: `Step 1: Loop from 2 to N\nStep 2: Check each number for primality\nStep 3: Print if prime`,
    output: `2\n3\n5\n7\n11\n13\n17\n19`,
    image: "",
    code: {
      java: `public class PrintPrimes {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 20;\n` +
            `    for(int num = 2; num <= n; num++) {\n` +
            `      boolean isPrime = true;\n` +
            `      for(int i = 2; i*i <= num; i++) {\n` +
            `        if(num % i == 0) {\n` +
            `          isPrime = false;\n` +
            `          break;\n` +
            `        }\n` +
            `      }\n` +
            `      if(isPrime) System.out.println(num);\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_primes(n):\n` +
              `  for num in range(2, n+1):\n` +
              `    is_prime = True\n` +
              `    for i in range(2, int(num**0.5) + 1):\n` +
              `      if num % i == 0:\n` +
              `        is_prime = False\n` +
              `        break\n` +
              `    if is_prime:\n` +
              `      print(num)\n` +
              `\nprint_primes(20)`,
      cpp: `#include <iostream>\n` +
           `#include <cmath>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 20;\n` +
           `  for(int num = 2; num <= n; num++) {\n` +
           `    bool isPrime = true;\n` +
           `    for(int i = 2; i <= sqrt(num); i++) {\n` +
           `      if(num % i == 0) {\n` +
           `        isPrime = false;\n` +
           `        break;\n` +
           `      }\n` +
           `    }\n` +
           `    if(isPrime) cout << num << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 13,
    title: "Factorial of Number",
    difficulty: "medium",
    level: "Medium",
    companies: ["Google", "Amazon"],
    description: `Find factorial of N (N!).\n\nInput: 5 → Output: 120 (5×4×3×2×1)`,
    explanation: `Step 1: Initialize fact = 1\nStep 2: Multiply fact by i from 1 to N\nStep 3: Print factorial`,
    output: `120`,
    image: "",
    code: {
      java: `public class Factorial {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 5;\n` +
            `    long fact = 1;\n` +
            `    for(int i = 1; i <= n; i++) {\n` +
            `      fact *= i;\n` +
            `    }\n` +
            `    System.out.println(fact);\n` +
            `  }\n` +
            `}`,
      python: `def factorial(n):\n` +
              `  fact = 1\n` +
              `  for i in range(1, n+1):\n` +
              `    fact *= i\n` +
              `  print(fact)\n` +
              `\nfactorial(5)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 5;\n` +
           `  long long fact = 1;\n` +
           `  for(int i = 1; i <= n; i++) {\n` +
           `    fact *= i;\n` +
           `  }\n` +
           `  cout << fact << endl;\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 14,
    title: "Multiplication Table",
    difficulty: "easy",
    level: "Easy",
    companies: ["TCS", "Wipro"],
    description: `Generate multiplication table of N.\n\nInput: 3 → Output:\n3 × 1 = 3\n3 × 2 = 6\n... up to 10`,
    explanation: `Step 1: Loop from 1 to 10\nStep 2: Print N × i = (N*i)\nStep 3: Format output properly`,
    output: `3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15\n3 x 6 = 18\n3 x 7 = 21\n3 x 8 = 24\n3 x 9 = 27\n3 x 10 = 30`,
    image: "",
    code: {
      java: `public class MultiplicationTable {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 3;\n` +
            `    for(int i = 1; i <= 10; i++) {\n` +
            `      System.out.println(n + " x " + i + " = " + (n*i));\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def multiplication_table(n):\n` +
              `  for i in range(1, 11):\n` +
              `    print(f"{n} x {i} = {n*i}")\n` +
              `\nmultiplication_table(3)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 3;\n` +
           `  for(int i = 1; i <= 10; i++) {\n` +
           `    cout << n << " x " << i << " = " << (n*i) << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 15,
    title: "Reverse a Number",
    difficulty: "medium",
    level: "Medium",
    companies: ["Infosys", "Capgemini"],
    description: `Reverse digits of number.\n\nInput: 123 → Output: 321`,
    explanation: `Step 1: Initialize rev = 0\nStep 2: Extract last digit (n%10)\nStep 3: Build reversed number`,
    output: `321`,
    image: "",
    code: {
      java: `public class ReverseNumber {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 123;\n` +
            `    int rev = 0;\n` +
            `    while(n > 0) {\n` +
            `      rev = rev * 10 + n % 10;\n` +
            `      n /= 10;\n` +
            `    }\n` +
            `    System.out.println(rev);\n` +
            `  }\n` +
            `}`,
      python: `def reverse_number(n):\n` +
              `  rev = 0\n` +
              `  while n > 0:\n` +
              `    rev = rev * 10 + n % 10\n` +
              `    n //= 10\n` +
              `  print(rev)\n` +
              `\nreverse_number(123)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 123;\n` +
           `  int rev = 0;\n` +
           `  while(n > 0) {\n` +
           `    rev = rev * 10 + n % 10;\n` +
           `    n /= 10;\n` +
           `  }\n` +
           `  cout << rev << endl;\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 16,
    title: "Check Palindrome Number",
    difficulty: "medium",
    level: "Medium",
    companies: ["Amazon", "Microsoft"],
    description: `Check if number is palindrome.\n\nInput: 121 → Output: Palindrome`,
    explanation: `Step 1: Reverse the number\nStep 2: Compare original with reversed\nStep 3: Print result`,
    output: `Palindrome`,
    image: "",
    code: {
      java: `public class PalindromeNumber {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 121;\n` +
            `    int original = n, rev = 0;\n` +
            `    while(n > 0) {\n` +
            `      rev = rev * 10 + n % 10;\n` +
            `      n /= 10;\n` +
            `    }\n` +
            `    System.out.println(original == rev ? "Palindrome" : "Not Palindrome");\n` +
            `  }\n` +
            `}`,
      python: `def is_palindrome_number(n):\n` +
              `  original = n\n` +
              `  rev = 0\n` +
              `  while n > 0:\n` +
              `    rev = rev * 10 + n % 10\n` +
              `    n //= 10\n` +
              `  print("Palindrome" if original == rev else "Not Palindrome")\n` +
              `\nis_palindrome_number(121)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 121;\n` +
           `  int original = n, rev = 0;\n` +
           `  while(n > 0) {\n` +
           `    rev = rev * 10 + n % 10;\n` +
           `    n /= 10;\n` +
           `  }\n` +
           `  cout << (original == rev ? "Palindrome" : "Not Palindrome") << endl;\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 17,
    title: "Sum of Digits",
    difficulty: "easy",
    level: "Easy",
    companies: ["TCS", "HCL"],
    description: `Find sum of digits of number.\n\nInput: 12345 → Output: 15 (1+2+3+4+5)`,
    explanation: `Step 1: Initialize sum = 0\nStep 2: Extract each digit using %10\nStep 3: Add to sum`,
    output: `15`,
    image: "",
    code: {
      java: `public class SumDigits {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 12345;\n` +
            `    int sum = 0;\n` +
            `    while(n > 0) {\n` +
            `      sum += n % 10;\n` +
            `      n /= 10;\n` +
            `    }\n` +
            `    System.out.println(sum);\n` +
            `  }\n` +
            `}`,
      python: `def sum_digits(n):\n` +
              `  sum_val = 0\n` +
              `  while n > 0:\n` +
              `    sum_val += n % 10\n` +
              `    n //= 10\n` +
              `  print(sum_val)\n` +
              `\nsum_digits(12345)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 12345;\n` +
           `  int sum = 0;\n` +
           `  while(n > 0) {\n` +
           `    sum += n % 10;\n` +
           `    n /= 10;\n` +
           `  }\n` +
           `  cout << sum << endl;\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 18,
    title: "Product of Digits",
    difficulty: "easy",
    level: "Easy",
    companies: ["Infosys", "Cognizant"],
    description: `Find product of digits of number.\n\nInput: 123 → Output: 6 (1×2×3)`,
    explanation: `Step 1: Initialize prod = 1\nStep 2: Multiply each digit\nStep 3: Handle zero case`,
    output: `6`,
    image: "",
    code: {
      java: `public class ProductDigits {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 123;\n` +
            `    int prod = 1;\n` +
            `    while(n > 0) {\n` +
            `      prod *= n % 10;\n` +
            `      n /= 10;\n` +
            `    }\n` +
            `    System.out.println(prod);\n` +
            `  }\n` +
            `}`,
      python: `def product_digits(n):\n` +
              `  prod = 1\n` +
              `  while n > 0:\n` +
              `    prod *= n % 10\n` +
              `    n //= 10\n` +
              `  print(prod)\n` +
              `\nproduct_digits(123)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 123;\n` +
           `  int prod = 1;\n` +
           `  while(n > 0) {\n` +
           `    prod *= n % 10;\n` +
           `    n /= 10;\n` +
           `  }\n` +
           `  cout << prod << endl;\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 19,
    title: "Count Digits",
    difficulty: "easy",
    level: "Easy",
    companies: ["Wipro", "Accenture"],
    description: `Count number of digits in number.\n\nInput: 12345 → Output: 5`,
    explanation: `Step 1: Initialize count = 0\nStep 2: Divide by 10 until n becomes 0\nStep 3: Count increments each time`,
    output: `5`,
    image: "",
    code: {
      java: `public class CountDigits {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 12345;\n` +
            `    int count = 0;\n` +
            `    while(n > 0) {\n` +
            `      count++;\n` +
            `      n /= 10;\n` +
            `    }\n` +
            `    System.out.println(count);\n` +
            `  }\n` +
            `}`,
      python: `def count_digits(n):\n` +
              `  count = 0\n` +
              `  while n > 0:\n` +
              `    count += 1\n` +
              `    n //= 10\n` +
              `  print(count)\n` +
              `\ncount_digits(12345)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 12345;\n` +
           `  int count = 0;\n` +
           `  while(n > 0) {\n` +
           `    count++;\n` +
           `    n /= 10;\n` +
           `  }\n` +
           `  cout << count << endl;\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 20,
    title: "Check Armstrong Number",
    difficulty: "medium",
    level: "Medium",
    companies: ["Google", "Amazon"],
    description: `Check Armstrong number (153 = 1³+5³+3³).\n\nInput: 153 → Output: Armstrong`,
    explanation: `Step 1: Count digits D\nStep 2: Sum each digit^D\nStep 3: Compare with original`,
    output: `Armstrong`,
    image: "",
    code: {
      java: `public class Armstrong {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 153;\n` +
            `    int original = n, sum = 0, digits = 0;\n` +
            `    // Count digits\n` +
            `    while(original > 0) {\n` +
            `      digits++;\n` +
            `      original /= 10;\n` +
            `    }\n` +
            `    original = n;\n` +
            `    while(original > 0) {\n` +
            `      int digit = original % 10;\n` +
            `      sum += (int)Math.pow(digit, digits);\n` +
            `      original /= 10;\n` +
            `    }\n` +
            `    System.out.println(n == sum ? "Armstrong" : "Not Armstrong");\n` +
            `  }\n` +
            `}`,
      python: `def is_armstrong(n):\n` +
              `  original = n\n` +
              `  digits = len(str(n))\n` +
              `  sum_val = 0\n` +
              `  while original > 0:\n` +
              `    digit = original % 10\n` +
              `    sum_val += digit ** digits\n` +
              `    original //= 10\n` +
              `  print("Armstrong" if n == sum_val else "Not Armstrong")\n` +
              `\nis_armstrong(153)`,
      cpp: `#include <iostream>\n` +
           `#include <cmath>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 153;\n` +
           `  int original = n, sum = 0, digits = 0;\n` +
           `  while(original > 0) {\n` +
           `    digits++;\n` +
           `    original /= 10;\n` +
           `  }\n` +
           `  original = n;\n` +
           `  while(original > 0) {\n` +
           `    int digit = original % 10;\n` +
           `    sum += pow(digit, digits);\n` +
           `    original /= 10;\n` +
           `  }\n` +
           `  cout << (n == sum ? "Armstrong" : "Not Armstrong") << endl;\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 21,
    title: "Fibonacci Series",
    difficulty: "medium",
    level: "Medium",
    companies: ["Microsoft", "TCS"],
    description: `Print Fibonacci series up to N terms.\n\nInput: 8 → Output: 0 1 1 2 3 5 8 13`,
    explanation: `Step 1: Initialize a=0, b=1\nStep 2: Print a, then generate next terms\nStep 3: Update a=b, b=a+b`,
    output: `0\n1\n1\n2\n3\n5\n8\n13`,
    image: "",
    code: {
      java: `public class Fibonacci {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 8;\n` +
            `    int a = 0, b = 1;\n` +
            `    for(int i = 0; i < n; i++) {\n` +
            `      System.out.println(a);\n` +
            `      int temp = a + b;\n` +
            `      a = b;\n` +
            `      b = temp;\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def fibonacci(n):\n` +
              `  a, b = 0, 1\n` +
              `  for i in range(n):\n` +
              `    print(a)\n` +
              `    a, b = b, a + b\n` +
              `\nfibonacci(8)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 8;\n` +
           `  int a = 0, b = 1;\n` +
           `  for(int i = 0; i < n; i++) {\n` +
           `    cout << a << endl;\n` +
           `    int temp = a + b;\n` +
           `    a = b;\n` +
           `    b = temp;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 22,
    title: "Nth Fibonacci Number",
    difficulty: "medium",
    level: "Medium",
    companies: ["Google", "Amazon"],
    description: `Find Nth Fibonacci number.\n\nInput: 8 → Output: 21`,
    explanation: `Step 1: Generate Fibonacci up to Nth term\nStep 2: Return the Nth term\nStep 3: Use iterative approach`,
    output: `21`,
    image: "",
    code: {
      java: `public class NthFibonacci {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 8;\n` +
            `    if(n == 0) {\n` +
            `      System.out.println(0);\n` +
            `      return;\n` +
            `    }\n` +
            `    int a = 0, b = 1;\n` +
            `    for(int i = 2; i <= n; i++) {\n` +
            `      int temp = a + b;\n` +
            `      a = b;\n` +
            `      b = temp;\n` +
            `    }\n` +
            `    System.out.println(b);\n` +
            `  }\n` +
            `}`,
      python: `def nth_fibonacci(n):\n` +
              `  if n == 0:\n` +
              `    print(0)\n` +
              `    return\n` +
              `  a, b = 0, 1\n` +
              `  for i in range(2, n+1):\n` +
              `    a, b = b, a + b\n` +
              `  print(b)\n` +
              `\nnth_fibonacci(8)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 8;\n` +
           `  if(n == 0) {\n` +
           `    cout << 0 << endl;\n` +
           `    return 0;\n` +
           `  }\n` +
           `  int a = 0, b = 1;\n` +
           `  for(int i = 2; i <= n; i++) {\n` +
           `    int temp = a + b;\n` +
           `    a = b;\n` +
           `    b = temp;\n` +
           `  }\n` +
           `  cout << b << endl;\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 23,
    title: "Swap Without Third Variable",
    difficulty: "easy",
    level: "Easy",
    companies: ["TCS", "Infosys"],
    description: `Swap two numbers without using temporary variable.\n\nInput: a=10, b=20 → Output: a=20, b=10`,
    explanation: `Step 1: Use arithmetic: a = a + b, b = a - b, a = a - b\nStep 2: Or use XOR: a ^= b, b ^= a, a ^= b\nStep 3: Print swapped values`,
    output: `a=20 b=10`,
    image: "",
    code: {
      java: `public class SwapNumbers {\n` +
            `  public static void main(String[] args) {\n` +
            `    int a = 10, b = 20;\n` +
            `    a = a + b;\n` +
            `    b = a - b;\n` +
            `    a = a - b;\n` +
            `    System.out.println("a=" + a + " b=" + b);\n` +
            `  }\n` +
            `}`,
      python: `def swap_numbers(a, b):\n` +
              `  a = a + b\n` +
              `  b = a - b\n` +
              `  a = a - b\n` +
              `  print(f"a={a} b={b}")\n` +
              `\nswap_numbers(10, 20)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int a = 10, b = 20;\n` +
           `  a = a + b;\n` +
           `  b = a - b;\n` +
           `  a = a - b;\n` +
           `  cout << "a=" << a << " b=" << b << endl;\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 24,
    title: "Smallest Array Element",
    difficulty: "medium",
    level: "Medium",
    companies: ["Amazon", "Google"],
    description: `Find smallest element in array.\n\nInput: [64, 34, 25, 12, 22] → Output: 12`,
    explanation: `Step 1: Initialize min = arr[0]\nStep 2: Loop through array\nStep 3: Update min if smaller found`,
    output: `12`,
    image: "",
    code: {
      java: `public class SmallestArray {\n` +
            `  public static void main(String[] args) {\n` +
            `    int[] arr = {64, 34, 25, 12, 22};\n` +
            `    int min = arr[0];\n` +
            `    for(int i = 1; i < arr.length; i++) {\n` +
            `      if(arr[i] < min) {\n` +
            `        min = arr[i];\n` +
            `      }\n` +
            `    }\n` +
            `    System.out.println(min);\n` +
            `  }\n` +
            `}`,
      python: `def smallest_array(arr):\n` +
              `  print(min(arr))\n` +
              `\narr = [64, 34, 25, 12, 22]\nsmallest_array(arr)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int arr[] = {64, 34, 25, 12, 22};\n` +
           `  int n = 5;\n` +
           `  int min = arr[0];\n` +
           `  for(int i = 1; i < n; i++) {\n` +
           `    if(arr[i] < min) {\n` +
           `      min = arr[i];\n` +
           `    }\n` +
           `  }\n` +
           `  cout << min << endl;\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 25,
    title: "Largest Array Element",
    difficulty: "medium",
    level: "Medium",
    companies: ["Microsoft", "TCS"],
    description: `Find largest element in array.\n\nInput: [64, 34, 25, 12, 22] → Output: 64`,
    explanation: `Step 1: Initialize max = arr[0]\nStep 2: Loop through array\nStep 3: Update max if larger found`,
    output: `64`,
    image: "",
    code: {
      java: `public class LargestArray {\n` +
            `  public static void main(String[] args) {\n` +
            `    int[] arr = {64, 34, 25, 12, 22};\n` +
            `    int max = arr[0];\n` +
            `    for(int i = 1; i < arr.length; i++) {\n` +
            `      if(arr[i] > max) {\n` +
            `        max = arr[i];\n` +
            `      }\n` +
            `    }\n` +
            `    System.out.println(max);\n` +
            `  }\n` +
            `}`,
      python: `def largest_array(arr):\n` +
              `  print(max(arr))\n` +
              `\narr = [64, 34, 25, 12, 22]\nlargest_array(arr)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int arr[] = {64, 34, 25, 12, 22};\n` +
           `  int n = 5;\n` +
           `  int max = arr[0];\n` +
           `  for(int i = 1; i < n; i++) {\n` +
           `    if(arr[i] > max) {\n` +
           `      max = arr[i];\n` +
           `    }\n` +
           `  }\n` +
           `  cout << max << endl;\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 26,
    title: "Sum of Array Elements",
    difficulty: "easy",
    level: "Easy",
    companies: ["Infosys", "Wipro"],
    description: `Find sum of all array elements.\n\nInput: [1, 2, 3, 4] → Output: 10`,
    explanation: `Step 1: Initialize sum = 0\nStep 2: Add each array element to sum\nStep 3: Print total sum`,
    output: `10`,
    image: "",
    code: {
      java: `public class ArraySum {\n` +
            `  public static void main(String[] args) {\n` +
            `    int[] arr = {1, 2, 3, 4};\n` +
            `    int sum = 0;\n` +
            `    for(int i = 0; i < arr.length; i++) {\n` +
            `      sum += arr[i];\n` +
            `    }\n` +
            `    System.out.println(sum);\n` +
            `  }\n` +
            `}`,
      python: `def array_sum(arr):\n` +
              `  print(sum(arr))\n` +
              `\narr = [1, 2, 3, 4]\narray_sum(arr)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int arr[] = {1, 2, 3, 4};\n` +
           `  int n = 4;\n` +
           `  int sum = 0;\n` +
           `  for(int i = 0; i < n; i++) {\n` +
           `    sum += arr[i];\n` +
           `  }\n` +
           `  cout << sum << endl;\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 27,
    title: "Array Average",
    difficulty: "easy",
    level: "Easy",
    companies: ["TCS", "Capgemini"],
    description: `Find average of array elements.\n\nInput: [1, 2, 3, 4] → Output: 2.5`,
    explanation: `Step 1: Calculate sum of elements\nStep 2: Divide by array length\nStep 3: Print average`,
    output: `2.5`,
    image: "",
    code: {
      java: `public class ArrayAverage {\n` +
            `  public static void main(String[] args) {\n` +
            `    int[] arr = {1, 2, 3, 4};\n` +
            `    int sum = 0;\n` +
            `    for(int i = 0; i < arr.length; i++) {\n` +
            `      sum += arr[i];\n` +
            `    }\n` +
            `    double avg = (double)sum / arr.length;\n` +
            `    System.out.println(avg);\n` +
            `  }\n` +
            `}`,
      python: `def array_average(arr):\n` +
              `  print(sum(arr) / len(arr))\n` +
              `\narr = [1, 2, 3, 4]\narray_average(arr)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int arr[] = {1, 2, 3, 4};\n` +
           `  int n = 4;\n` +
           `  int sum = 0;\n` +
           `  for(int i = 0; i < n; i++) {\n` +
           `    sum += arr[i];\n` +
           `  }\n` +
           `  double avg = (double)sum / n;\n` +
           `  cout << avg << endl;\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 28,
    title: "Count Even Odd Array",
    difficulty: "medium",
    level: "Medium",
    companies: ["Amazon", "HCL"],
    description: `Count even & odd numbers in array.\n\nInput: [1, 2, 3, 4, 5] → Output: Even:2 Odd:3`,
    explanation: `Step 1: Initialize even=0, odd=0 counters\nStep 2: Check each element %2\nStep 3: Print counts`,
    output: `Even: 2 Odd: 3`,
    image: "",
    code: {
      java: `public class EvenOddCount {\n` +
            `  public static void main(String[] args) {\n` +
            `    int[] arr = {1, 2, 3, 4, 5};\n` +
            `    int even = 0, odd = 0;\n` +
            `    for(int i = 0; i < arr.length; i++) {\n` +
            `      if(arr[i] % 2 == 0) even++;\n` +
            `      else odd++;\n` +
            `    }\n` +
            `    System.out.println("Even: " + even + " Odd: " + odd);\n` +
            `  }\n` +
            `}`,
      python: `def count_even_odd(arr):\n` +
              `  even = sum(1 for x in arr if x % 2 == 0)\n` +
              `  odd = len(arr) - even\n` +
              `  print(f"Even: {even} Odd: {odd}")\n` +
              `\narr = [1, 2, 3, 4, 5]\ncount_even_odd(arr)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int arr[] = {1, 2, 3, 4, 5};\n` +
           `  int n = 5;\n` +
           `  int even = 0, odd = 0;\n` +
           `  for(int i = 0; i < n; i++) {\n` +
           `    if(arr[i] % 2 == 0) even++;\n` +
           `    else odd++;\n` +
           `  }\n` +
           `  cout << "Even: " << even << " Odd: " << odd << endl;\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 29,
    title: "String Palindrome",
    difficulty: "medium",
    level: "Medium",
    companies: ["Google", "Microsoft"],
    description: `Check if string is palindrome.\n\nInput: "radar" → Output: Palindrome`,
    explanation: `Step 1: Compare characters from start and end\nStep 2: Move towards center\nStep 3: If mismatch found, not palindrome`,
    output: `Palindrome`,
    image: "",
    code: {
      java: `public class StringPalindrome {\n` +
            `  public static void main(String[] args) {\n` +
            `    String str = "radar";\n` +
            `    int left = 0, right = str.length() - 1;\n` +
            `    boolean isPalindrome = true;\n` +
            `    while(left < right) {\n` +
            `      if(str.charAt(left) != str.charAt(right)) {\n` +
            `        isPalindrome = false;\n` +
            `        break;\n` +
            `      }\n` +
            `      left++;\n` +
            `      right--;\n` +
            `    }\n` +
            `    System.out.println(isPalindrome ? "Palindrome" : "Not Palindrome");\n` +
            `  }\n` +
            `}`,
      python: `def is_string_palindrome(s):\n` +
              `  left, right = 0, len(s) - 1\n` +
              `  while left < right:\n` +
              `    if s[left] != s[right]:\n` +
              `      return "Not Palindrome"\n` +
              `    left += 1\n` +
              `    right -= 1\n` +
              `  return "Palindrome"\n` +
              `\nprint(is_string_palindrome("radar"))`,
      cpp: `#include <iostream>\n` +
           `#include <string>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  string str = "radar";\n` +
           `  int left = 0, right = str.length() - 1;\n` +
           `  bool isPalindrome = true;\n` +
           `  while(left < right) {\n` +
           `    if(str[left] != str[right]) {\n` +
           `      isPalindrome = false;\n` +
           `      break;\n` +
           `    }\n` +
           `    left++;\n` +
           `    right--;\n` +
           `  }\n` +
           `  cout << (isPalindrome ? "Palindrome" : "Not Palindrome") << endl;\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 30,
    title: "Count Vowels Consonants",
    difficulty: "easy",
    level: "Easy",
    companies: ["TCS", "Infosys"],
    description: `Count vowels and consonants in string.\n\nInput: "hello" → Output: Vowels:2 Consonants:3`,
    explanation: `Step 1: Initialize vowel=0, consonant=0\nStep 2: Check each character in lowercase\nStep 3: Print counts`,
    output: `Vowels: 2 Consonants: 3`,
    image: "",
    code: {
      java: `public class VowelConsonant {\n` +
            `  public static void main(String[] args) {\n` +
            `    String str = "hello";\n` +
            `    str = str.toLowerCase();\n` +
            `    int vowels = 0, consonants = 0;\n` +
            `    for(int i = 0; i < str.length(); i++) {\n` +
            `      char ch = str.charAt(i);\n` +
            `      if(ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') {\n` +
            `        vowels++;\n` +
            `      } else if(ch >= 'a' && ch <= 'z') {\n` +
            `        consonants++;\n` +
            `      }\n` +
            `    }\n` +
            `    System.out.println("Vowels: " + vowels + " Consonants: " + consonants);\n` +
            `  }\n` +
            `}`,
      python: `def count_vowels_consonants(s):\n` +
              `  s = s.lower()\n` +
              `  vowels = sum(1 for ch in s if ch in 'aeiou')\n` +
              `  consonants = sum(1 for ch in s if ch.isalpha() and ch not in 'aeiou')\n` +
              `  print(f"Vowels: {vowels} Consonants: {consonants}")\n` +
              `\ncount_vowels_consonants("hello")`,
      cpp: `#include <iostream>\n` +
           `#include <string>\n` +
           `#include <cctype>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  string str = "hello";\n` +
           `  int vowels = 0, consonants = 0;\n` +
           `  for(char ch : str) {\n` +
           `    ch = tolower(ch);\n` +
           `    if(ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') {\n` +
           `      vowels++;\n` +
           `    } else if(ch >= 'a' && ch <= 'z') {\n` +
           `      consonants++;\n` +
           `    }\n` +
           `  }\n` +
           `  cout << "Vowels: " << vowels << " Consonants: " << consonants << endl;\n` +
           `  return 0;\n` +
           `}`
    }
  }


];
