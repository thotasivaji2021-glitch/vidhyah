export const patternsData  = [
  // EASY LEVEL (1-10)
  {
    id: 1,
    title: "Right Triangle Stars",
    difficulty: "easy",
    level: "Easy",
    companies: ["Amazon", "Google"],
    description: `Print this pattern for n=4:\n\n` +
                 `*\n` +
                 `**\n` +
                 `***\n` +
                 `****`,
    explanation: `Step 1: Outer loop runs from 0 to n-1 (4 rows)\n` +
                 `Step 2: Inner loop prints (i+1) stars in row i\n` +
                 `Step 3: Print newline after each row completion`,
    output: `*\n**\n***\n****`,
    image: "",
    code: {
      java: `public class RightTriangle {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 4;\n` +
            `    for(int i = 0; i < n; i++) {\n` +
            `      for(int j = 0; j <= i; j++) {\n` +
            `        System.out.print("*");\n` +
            `      }\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_right_triangle(n):\n` +
              `  for i in range(n):\n` +
              `    for j in range(i + 1):\n` +
              `      print("*", end="")\n` +
              `    print()\n` +
              `\nprint_right_triangle(4)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 4;\n` +
           `  for(int i = 0; i < n; i++) {\n` +
           `    for(int j = 0; j <= i; j++) {\n` +
           `      cout << "*";\n` +
           `    }\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 2,
    title: "Inverted Right Triangle",
    difficulty: "easy",
    level: "Easy",
    companies: ["Microsoft", "TCS"],
    description: `Print this pattern for n=4:\n\n` +
                 `****\n` +
                 `***\n` +
                 `**\n` +
                 `*`,
    explanation: `Step 1: Outer loop from n-1 to 0 (reverse)\n` +
                 `Step 2: Inner loop prints (i+1) stars\n` +
                 `Step 3: Decreasing pattern using reverse counting`,
    output: `****\n***\n**\n*`,
    image: "",
    code: {
      java: `public class InvertedTriangle {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 4;\n` +
            `    for(int i = n-1; i >= 0; i--) {\n` +
            `      for(int j = 0; j <= i; j++) {\n` +
            `        System.out.print("*");\n` +
            `      }\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_inverted_triangle(n):\n` +
              `  for i in range(n-1, -1, -1):\n` +
              `    for j in range(i + 1):\n` +
              `      print("*", end="")\n` +
              `    print()\n` +
              `\nprint_inverted_triangle(4)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 4;\n` +
           `  for(int i = n-1; i >= 0; i--) {\n` +
           `    for(int j = 0; j <= i; j++) {\n` +
           `      cout << "*";\n` +
           `    }\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 3,
    title: "Solid Square Pattern",
    difficulty: "easy",
    level: "Easy",
    companies: ["Google", "Infosys"],
    description: `Print this pattern for n=4:\n\n` +
                 `****\n` +
                 `****\n` +
                 `****\n` +
                 `****`,
    explanation: `Step 1: Outer loop runs n times\n` +
                 `Step 2: Inner loop always prints n stars\n` +
                 `Step 3: Fixed size square pattern`,
    output: `****\n****\n****\n****`,
    image: "",
    code: {
      java: `public class SolidSquare {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 4;\n` +
            `    for(int i = 0; i < n; i++) {\n` +
            `      for(int j = 0; j < n; j++) {\n` +
            `        System.out.print("*");\n` +
            `      }\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_solid_square(n):\n` +
              `  for i in range(n):\n` +
              `    for j in range(n):\n` +
              `      print("*", end="")\n` +
              `    print()\n` +
              `\nprint_solid_square(4)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 4;\n` +
           `  for(int i = 0; i < n; i++) {\n` +
           `    for(int j = 0; j < n; j++) {\n` +
           `      cout << "*";\n` +
           `    }\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 4,
    title: "Hollow Square Pattern",
    difficulty: "easy",
    level: "Easy",
    companies: ["Amazon", "Wipro"],
    description: `Print this pattern for n=4:\n\n` +
                 `*\n` +
                 `*  *\n` +
                 `*  *\n` +
                 `****`,
    explanation: `Step 1: Print only border stars\n` +
                 `Step 2: First/last row: n stars\n` +
                 `Step 3: Middle rows: 1st + last star only`,
    output: `*   *\n*   *\n*   *\n****`,
    image: "",
    code: {
      java: `public class HollowSquare {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 4;\n` +
            `    for(int i = 0; i < n; i++) {\n` +
            `      for(int j = 0; j < n; j++) {\n` +
            `        if(i == 0 || i == n-1 || j == 0 || j == n-1)\n` +
            `          System.out.print("*");\n` +
            `        else\n` +
            `          System.out.print(" ");\n` +
            `      }\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_hollow_square(n):\n` +
              `  for i in range(n):\n` +
              `    for j in range(n):\n` +
              `      if i == 0 or i == n-1 or j == 0 or j == n-1:\n` +
              `        print("*", end="")\n` +
              `      else:\n` +
              `        print(" ", end="")\n` +
              `    print()\n` +
              `\nprint_hollow_square(4)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 4;\n` +
           `  for(int i = 0; i < n; i++) {\n` +
           `    for(int j = 0; j < n; j++) {\n` +
           `      if(i == 0 || i == n-1 || j == 0 || j == n-1)\n` +
           `        cout << "*";\n` +
           `      else\n` +
           `        cout << " ";\n` +
           `    }\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 5,
    title: "Left Aligned Triangle",
    difficulty: "easy",
    level: "Easy",
    companies: ["TCS", "Accenture"],
    description: `Print this pattern for n=4:\n\n` +
                 `*\n` +
                 `**\n` +
                 `***\n` +
                 `****`,
    explanation: `Step 1: Same as right triangle\n` +
                 `Step 2: No leading spaces needed\n` +
                 `Step 3: Left-aligned by default`,
    output: `*\n**\n***\n****`,
    image: "",
    code: {
      java: `public class LeftTriangle {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 4;\n` +
            `    for(int i = 0; i < n; i++) {\n` +
            `      for(int j = 0; j <= i; j++) {\n` +
            `        System.out.print("*");\n` +
            `      }\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_left_triangle(n):\n` +
              `  for i in range(n):\n` +
              `    print("*" * (i + 1))\n` +
              `\nprint_left_triangle(4)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 4;\n` +
           `  for(int i = 0; i < n; i++) {\n` +
           `    for(int j = 0; j <= i; j++) {\n` +
           `      cout << "*";\n` +
           `    }\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 6,
    title: "Number Triangle 1-4",
    difficulty: "easy",
    level: "Easy",
    companies: ["Google", "Microsoft"],
    description: `Print this pattern for n=4:\n\n` +
                 `1\n` +
                 `22\n` +
                 `333\n` +
                 `4444`,
    explanation: `Step 1: Outer loop for rows\n` +
                 `Step 2: Inner loop prints (i+1) times row number\n` +
                 `Step 3: Use (i+1) as number to print`,
    output: `1\n22\n333\n4444`,
    image: "",
    code: {
      java: `public class NumberTriangle {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 4;\n` +
            `    for(int i = 0; i < n; i++) {\n` +
            `      for(int j = 0; j <= i; j++) {\n` +
            `        System.out.print(i+1);\n` +
            `      }\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_number_triangle(n):\n` +
              `  for i in range(n):\n` +
              `    print(str(i+1) * (i + 1))\n` +
              `\nprint_number_triangle(4)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 4;\n` +
           `  for(int i = 0; i < n; i++) {\n` +
           `    for(int j = 0; j <= i; j++) {\n` +
           `      cout << (i+1);\n` +
           `    }\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 7,
    title: "Reverse Number Triangle",
    difficulty: "easy",
    level: "Easy",
    companies: ["Amazon", "Infosys"],
    description: `Print this pattern for n=4:\n\n` +
                 `4\n` +
                 `33\n` +
                 `222\n` +
                 `1111`,
    explanation: `Step 1: Outer loop from n-1 to 0\n` +
                 `Step 2: Print (i+1) times row number\n` +
                 `Step 3: Use i as number value`,
    output: `4\n33\n222\n1111`,
    image: "",
    code: {
      java: `public class ReverseNumberTriangle {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 4;\n` +
            `    for(int i = n-1; i >= 0; i--) {\n` +
            `      for(int j = 0; j <= i; j++) {\n` +
            `        System.out.print(i+1);\n` +
            `      }\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_reverse_number_triangle(n):\n` +
              `  for i in range(n-1, -1, -1):\n` +
              `    print(str(i+1) * (i + 1))\n` +
              `\nprint_reverse_number_triangle(4)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 4;\n` +
           `  for(int i = n-1; i >= 0; i--) {\n` +
           `    for(int j = 0; j <= i; j++) {\n` +
           `      cout << (i+1);\n` +
           `    }\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 8,
    title: "Centered Triangle Stars",
    difficulty: "easy",
    level: "Easy",
    companies: ["TCS", "Wipro"],
    description: `Print this pattern for n=4:\n\n` +
                 `   *\n` +
                 `  **\n` +
                 ` ***\n` +
                 `****`,
    explanation: `Step 1: Print (n-i-1) spaces first\n` +
                 `Step 2: Then print (i+1) stars\n` +
                 `Step 3: Two separate loops`,
    output: `   *\n  **\n ***\n****`,
    image: "",
    code: {
      java: `public class CenteredTriangle {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 4;\n` +
            `    for(int i = 0; i < n; i++) {\n` +
            `      for(int j = 0; j < n-i-1; j++) {\n` +
            `        System.out.print(" ");\n` +
            `      }\n` +
            `      for(int j = 0; j <= i; j++) {\n` +
            `        System.out.print("*");\n` +
            `      }\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_centered_triangle(n):\n` +
              `  for i in range(n):\n` +
              `    print(" " * (n-i-1) + "*" * (i + 1))\n` +
              `\nprint_centered_triangle(4)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 4;\n` +
           `  for(int i = 0; i < n; i++) {\n` +
           `    for(int j = 0; j < n-i-1; j++) {\n` +
           `      cout << " ";\n` +
           `    }\n` +
           `    for(int j = 0; j <= i; j++) {\n` +
           `      cout << "*";\n` +
           `    }\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 9,
    title: "Inverted Centered Triangle",
    difficulty: "easy",
    level: "Easy",
    companies: ["Google", "Accenture"],
    description: `Print this pattern for n=4:\n\n` +
                 `****\n` +
                 ` ***\n` +
                 `  **\n` +
                 `   *`,
    explanation: `Step 1: Outer loop from n-1 to 0\n` +
                 `Step 2: Print i spaces + (n-i) stars\n` +
                 `Step 3: Reverse centering logic`,
    output: `****\n ***\n  **\n   *`,
    image: "",
    code: {
      java: `public class InvertedCentered {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 4;\n` +
            `    for(int i = n-1; i >= 0; i--) {\n` +
            `      for(int j = 0; j < n-i-1; j++) {\n` +
            `        System.out.print(" ");\n` +
            `      }\n` +
            `      for(int j = 0; j <= i; j++) {\n` +
            `        System.out.print("*");\n` +
            `      }\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_inverted_centered(n):\n` +
              `  for i in range(n-1, -1, -1):\n` +
              `    print(" " * (n-i-1) + "*" * (i + 1))\n` +
              `\nprint_inverted_centered(4)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 4;\n` +
           `  for(int i = n-1; i >= 0; i--) {\n` +
           `    for(int j = 0; j < n-i-1; j++) {\n` +
           `      cout << " ";\n` +
           `    }\n` +
           `    for(int j = 0; j <= i; j++) {\n` +
           `      cout << "*";\n` +
           `    }\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 10,
    title: "Simple Pyramid",
    difficulty: "easy",
    level: "Easy",
    companies: ["Microsoft", "Capgemini"],
    description: `Print this pattern for n=4:\n\n` +
                 `  *\n` +
                 ` ***\n` +
                 `*****`,
    explanation: `Step 1: Print spaces: (n-i-1)*2\n` +
                 `Step 2: Print stars: (2*i+1)\n` +
                 `Step 3: Basic pyramid shape`,
    output: `  *\n ***\n*****`,
    image: "",
    code: {
      java: `public class SimplePyramid {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 3;\n` +
            `    for(int i = 0; i < n; i++) {\n` +
            `      for(int j = 0; j < n-i-1; j++) System.out.print(" ");\n` +
            `      for(int j = 0; j < 2*i+1; j++) System.out.print("*");\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_simple_pyramid(n):\n` +
              `  for i in range(n):\n` +
              `    print(" " * (n-i-1) + "*" * (2*i + 1))\n` +
              `\nprint_simple_pyramid(3)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 3;\n` +
           `  for(int i = 0; i < n; i++) {\n` +
           `    for(int j = 0; j < n-i-1; j++) cout << " ";\n` +
           `    for(int j = 0; j < 2*i+1; j++) cout << "*";\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  }
  ,  // MEDIUM LEVEL (11-20)
  {
    id: 11,
    title: "Full Pyramid Pattern",
    difficulty: "medium",
    level: "Medium",
    companies: ["Amazon", "Wipro"],
    description: `Print this pattern for n=4:\n\n` +
                 `    *\n` +
                 `   ***\n` +
                 `  *****\n` +
                 ` *******`,
    explanation: `Step 1: Print (n-i-1) spaces\n` +
                 `Step 2: Print (2*i+1) stars\n` +
                 `Step 3: Centered pyramid with odd stars`,
    output: `    *\n   ***\n  *****\n *******`,
    image: "",
    code: {
      java: `public class FullPyramid {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 4;\n` +
            `    for(int i = 0; i < n; i++) {\n` +
            `      for(int j = 0; j < n-i-1; j++) {\n` +
            `        System.out.print(" ");\n` +
            `      }\n` +
            `      for(int j = 0; j < 2*i+1; j++) {\n` +
            `        System.out.print("*");\n` +
            `      }\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_full_pyramid(n):\n` +
              `  for i in range(n):\n` +
              `    print(" " * (n-i-1) + "*" * (2*i + 1))\n` +
              `\nprint_full_pyramid(4)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 4;\n` +
           `  for(int i = 0; i < n; i++) {\n` +
           `    for(int j = 0; j < n-i-1; j++) cout << " ";\n` +
           `    for(int j = 0; j < 2*i+1; j++) cout << "*";\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 12,
    title: "Inverted Full Pyramid",
    difficulty: "medium",
    level: "Medium",
    companies: ["Google", "TCS"],
    description: `Print this pattern for n=4:\n\n` +
                 ` *******\n` +
                 `  *****\n` +
                 `   ***\n` +
                 `    *`,
    explanation: `Step 1: Outer loop from n-1 to 0\n` +
                 `Step 2: Print i spaces + (2*(n-i-1)+1) stars\n` +
                 `Step 3: Mirror pyramid logic`,
    output: ` *******\n  *****\n   ***\n    *`,
    image: "",
    code: {
      java: `public class InvertedPyramid {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 4;\n` +
            `    for(int i = n-1; i >= 0; i--) {\n` +
            `      for(int j = 0; j < n-i-1; j++) {\n` +
            `        System.out.print(" ");\n` +
            `      }\n` +
            `      for(int j = 0; j < 2*i+1; j++) {\n` +
            `        System.out.print("*");\n` +
            `      }\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_inverted_pyramid(n):\n` +
              `  for i in range(n-1, -1, -1):\n` +
              `    print(" " * (n-i-1) + "*" * (2*i + 1))\n` +
              `\nprint_inverted_pyramid(4)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 4;\n` +
           `  for(int i = n-1; i >= 0; i--) {\n` +
           `    for(int j = 0; j < n-i-1; j++) cout << " ";\n` +
           `    for(int j = 0; j < 2*i+1; j++) cout << "*";\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 13,
    title: "Diamond Pattern",
    difficulty: "medium",
    level: "Medium",
    companies: ["Microsoft", "Infosys"],
    description: `Print this pattern for n=3:\n\n` +
                 `  *\n` +
                 ` ***\n` +
                 `*****\n` +
                 ` ***\n` +
                 `  *`,
    explanation: `Step 1: Upper pyramid (n rows)\n` +
                 `Step 2: Lower pyramid (n-1 rows)\n` +
                 `Step 3: Combine both halves`,
    output: `  *\n ***\n*****\n ***\n  *`,
    image: "",
    code: {
      java: `public class Diamond {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 3;\n` +
            `    // Upper half\n` +
            `    for(int i = 0; i < n; i++) {\n` +
            `      for(int j = 0; j < n-i-1; j++) System.out.print(" ");\n` +
            `      for(int j = 0; j < 2*i+1; j++) System.out.print("*");\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `    // Lower half\n` +
            `    for(int i = n-2; i >= 0; i--) {\n` +
            `      for(int j = 0; j < n-i-1; j++) System.out.print(" ");\n` +
            `      for(int j = 0; j < 2*i+1; j++) System.out.print("*");\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_diamond(n):\n` +
              `  for i in range(n):\n` +
              `    print(" " * (n-i-1) + "*" * (2*i + 1))\n` +
              `  for i in range(n-2, -1, -1):\n` +
              `    print(" " * (n-i-1) + "*" * (2*i + 1))\n` +
              `\nprint_diamond(3)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 3;\n` +
           `  for(int i = 0; i < n; i++) {\n` +
           `    for(int j = 0; j < n-i-1; j++) cout << " ";\n` +
           `    for(int j = 0; j < 2*i+1; j++) cout << "*";\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  for(int i = n-2; i >= 0; i--) {\n` +
           `    for(int j = 0; j < n-i-1; j++) cout << " ";\n` +
           `    for(int j = 0; j < 2*i+1; j++) cout << "*";\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 14,
    title: "Hollow Pyramid",
    difficulty: "medium",
    level: "Medium",
    companies: ["Amazon", "Capgemini"],
    description: `Print this pattern for n=4:\n\n` +
                 `    *\n` +
                 `   * *\n` +
                 `  *   *\n` +
                 ` *     *`,
    explanation: `Step 1: Print spaces + first star\n` +
                 `Step 2: Print middle spaces (2*i-1)\n` +
                 `Step 3: Print last star (except first row)`,
    output: `    *\n   * *\n  *   *\n *     *`,
    image: "",
    code: {
      java: `public class HollowPyramid {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 4;\n` +
            `    for(int i = 0; i < n; i++) {\n` +
            `      for(int j = 0; j < n-i-1; j++) System.out.print(" ");\n` +
            `      System.out.print("*");\n` +
            `      if(i > 0) {\n` +
            `        for(int j = 0; j < 2*i-1; j++) System.out.print(" ");\n` +
            `        System.out.print("*");\n` +
            `      }\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_hollow_pyramid(n):\n` +
              `  for i in range(n):\n` +
              `    print(" " * (n-i-1) + "*" + (" " * (2*i-1) + "*" if i > 0 else ""))\n` +
              `\nprint_hollow_pyramid(4)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 4;\n` +
           `  for(int i = 0; i < n; i++) {\n` +
           `    for(int j = 0; j < n-i-1; j++) cout << " ";\n` +
           `    cout << "*";\n` +
           `    if(i > 0) {\n` +
           `      for(int j = 0; j < 2*i-1; j++) cout << " ";\n` +
           `      cout << "*";\n` +
           `    }\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 15,
    title: "Butterfly Pattern",
    difficulty: "medium",
    level: "Medium",
    companies: ["Google", "Accenture"],
    description: `Print this pattern for n=2:\n\n` +
                 `* *\n` +
                 `* * *\n` +
                 `* * *\n` +
                 `* *`,
    explanation: `Step 1: Upper half with increasing stars\n` +
                 `Step 2: Lower half mirror\n` +
                 `Step 3: Two triangles combined`,
    output: `* *\n* * *\n* * *\n* *`,
    image: "",
    code: {
      java: `public class Butterfly {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 2;\n` +
            `    for(int i = 1; i <= n; i++) {\n` +
            `      for(int j = 1; j <= i; j++) System.out.print("* ");\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `    for(int i = n-1; i >= 1; i--) {\n` +
            `      for(int j = 1; j <= i; j++) System.out.print("* ");\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_butterfly(n):\n` +
              `  for i in range(1, n+1):\n` +
              `    print("* " * i)\n` +
              `  for i in range(n-1, 0, -1):\n` +
              `    print("* " * i)\n` +
              `\nprint_butterfly(2)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 2;\n` +
           `  for(int i = 1; i <= n; i++) {\n` +
           `    for(int j = 1; j <= i; j++) cout << "* ";\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  for(int i = n-1; i >= 1; i--) {\n` +
           `    for(int j = 1; j <= i; j++) cout << "* ";\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 16,
    title: "Hourglass Pattern",
    difficulty: "medium",
    level: "Medium",
    companies: ["Microsoft", "Wipro"],
    description: `Print this pattern for n=3:\n\n` +
                 `*******\n` +
                 ` ***** \n` +
                 `  ***  \n` +
                 ` ***** \n` +
                 `*******`,
    explanation: `Step 1: Upper inverted pyramid\n` +
                 `Step 2: Lower pyramid\n` +
                 `Step 3: Proper spacing alignment`,
    output: `*******\n ***** \n  ***  \n ***** \n*******`,
    image: "",
    code: {
      java: `public class Hourglass {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 3;\n` +
            `    for(int i = 0; i < n; i++) {\n` +
            `      for(int j = 0; j < i; j++) System.out.print(" ");\n` +
            `      for(int j = 0; j < 2*(n-i)-1; j++) System.out.print("*");\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `    for(int i = 1; i <= n; i++) {\n` +
            `      for(int j = 0; j < n-i; j++) System.out.print(" ");\n` +
            `      for(int j = 0; j < 2*i-1; j++) System.out.print("*");\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_hourglass(n):\n` +
              `  for i in range(n):\n` +
              `    print(" " * i + "*" * (2*(n-i)-1))\n` +
              `  for i in range(1, n+1):\n` +
              `    print(" " * (n-i) + "*" * (2*i-1))\n` +
              `\nprint_hourglass(3)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 3;\n` +
           `  for(int i = 0; i < n; i++) {\n` +
           `    for(int j = 0; j < i; j++) cout << " ";\n` +
           `    for(int j = 0; j < 2*(n-i)-1; j++) cout << "*";\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  for(int i = 1; i <= n; i++) {\n` +
           `    for(int j = 0; j < n-i; j++) cout << " ";\n` +
           `    for(int j = 0; j < 2*i-1; j++) cout << "*";\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 17,
    title: "Number Pyramid",
    difficulty: "medium",
    level: "Medium",
    companies: ["TCS", "Infosys"],
    description: `Print this pattern for n=4:\n\n` +
                 `    1\n` +
                 `   212\n` +
                 `  32123\n` +
                 ` 4321234`,
    explanation: `Step 1: Print spaces + decreasing numbers\n` +
                 `Step 2: Print increasing numbers\n` +
                 `Step 3: Two inner loops per row`,
    output: `    1\n   212\n  32123\n 4321234`,
    image: "",
    code: {
      java: `public class NumberPyramid {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 4;\n` +
            `    for(int i = 0; i < n; i++) {\n` +
            `      for(int j = 0; j < n-i-1; j++) System.out.print(" ");\n` +
            `      for(int j = i; j >= 1; j--) System.out.print(j);\n` +
            `      for(int j = 2; j <= i+1; j++) System.out.print(j);\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_number_pyramid(n):\n` +
              `  for i in range(n):\n` +
              `    print(" " * (n-i-1) + "".join(str(j) for j in range(i, 0, -1)) + "".join(str(j) for j in range(2, i+2)))\n` +
              `\nprint_number_pyramid(4)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 4;\n` +
           `  for(int i = 0; i < n; i++) {\n` +
           `    for(int j = 0; j < n-i-1; j++) cout << " ";\n` +
           `    for(int j = i; j >= 1; j--) cout << j;\n` +
           `    for(int j = 2; j <= i+1; j++) cout << j;\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 18,
    title: "Mirror Pyramid",
    difficulty: "medium",
    level: "Medium",
    companies: ["Google", "HCL"],
    description: `Print this pattern for n=4:\n\n` +
                 `    *    *\n` +
                 `   * *  * *\n` +
                 `  *   **   *\n` +
                 ` *        *`,
    explanation: `Step 1: Left pyramid + right pyramid\n` +
                 `Step 2: Middle gap increases\n` +
                 `Step 3: Symmetric mirror pattern`,
    output: `    *    *\n   * *  * *\n  *   **   *\n *        *`,
    image: "",
    code: {
      java: `public class MirrorPyramid {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 4;\n` +
            `    for(int i = 0; i < n; i++) {\n` +
            `      for(int j = 0; j < n-i-1; j++) System.out.print(" ");\n` +
            `      for(int j = 0; j <= i; j++) System.out.print("*");\n` +
            `      for(int j = 0; j < 2*(n-i-2); j++) System.out.print(" ");\n` +
            `      for(int j = 0; j <= i; j++) System.out.print("*");\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_mirror_pyramid(n):\n` +
              `  for i in range(n):\n` +
              `    print(" " * (n-i-1) + "*" * (i+1) + " " * (2*(n-i-2)) + "*" * (i+1))\n` +
              `\nprint_mirror_pyramid(4)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 4;\n` +
           `  for(int i = 0; i < n; i++) {\n` +
           `    for(int j = 0; j < n-i-1; j++) cout << " ";\n` +
           `    for(int j = 0; j <= i; j++) cout << "*";\n` +
           `    for(int j = 0; j < 2*(n-i-2); j++) cout << " ";\n` +
           `    for(int j = 0; j <= i; j++) cout << "*";\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 19,
    title: "Zigzag Pattern",
    difficulty: "medium",
    level: "Medium",
    companies: ["Amazon", "Cognizant"],
    description: `Print this pattern for n=4:\n\n` +
                 `*****\n` +
                 `   *\n` +
                 `*****\n` +
                 `    *`,
    explanation: `Step 1: Alternate full and single star rows\n` +
                 `Step 2: Calculate proper spacing\n` +
                 `Step 3: Zigzag positioning`,
    output: `*****\n   *\n*****\n    *`,
    image: "",
    code: {
      java: `public class Zigzag {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 4;\n` +
            `    for(int i = 0; i < n; i++) {\n` +
            `      if(i % 2 == 0) {\n` +
            `        for(int j = 0; j < n; j++) System.out.print("*");\n` +
            `      } else {\n` +
            `        for(int j = 0; j < i; j++) System.out.print(" ");\n` +
            `        System.out.print("*");\n` +
            `      }\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_zigzag(n):\n` +
              `  for i in range(n):\n` +
              `    if i % 2 == 0:\n` +
              `      print("*" * n)\n` +
              `    else:\n` +
              `      print(" " * i + "*")\n` +
              `\nprint_zigzag(4)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 4;\n` +
           `  for(int i = 0; i < n; i++) {\n` +
           `    if(i % 2 == 0) {\n` +
           `      for(int j = 0; j < n; j++) cout << "*";\n` +
           `    } else {\n` +
           `      for(int j = 0; j < i; j++) cout << " ";\n` +
           `      cout << "*";\n` +
           `    }\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 20,
    title: "Alphabet Triangle",
    difficulty: "medium",
    level: "Medium",
    companies: ["Google", "TCS"],
    description: `Print this pattern for n=4:\n\n` +
                 `A\n` +
                 `BC\n` +
                 `CDE\n` +
                 `DEFG`,
    explanation: `Step 1: Start from 'A' + i\n` +
                 `Step 2: Print (i+1) alphabets per row\n` +
                 `Step 3: Sequential alphabet printing`,
    output: `A\nBC\nCDE\nDEFG`,
    image: "",
    code: {
      java: `public class AlphabetTriangle {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 4;\n` +
            `    for(int i = 0; i < n; i++) {\n` +
            `      char start = (char)('A' + i);\n` +
            `      for(int j = 0; j <= i; j++) {\n` +
            `        System.out.print((char)(start + j));\n` +
            `      }\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_alphabet_triangle(n):\n` +
              `  for i in range(n):\n` +
              `    start = chr(ord('A') + i)\n` +
              `    for j in range(i + 1):\n` +
              `      print(chr(ord(start) + j), end="")\n` +
              `    print()\n` +
              `\nprint_alphabet_triangle(4)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 4;\n` +
           `  for(int i = 0; i < n; i++) {\n` +
           `    char start = 'A' + i;\n` +
           `    for(int j = 0; j <= i; j++) {\n` +
           `      cout << (char)(start + j);\n` +
           `    }\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  }
, 
  {
    id: 21,
    title: "Hollow Diamond Pattern",
    difficulty: "hard",
    level: "Hard",
    companies: ["Google", "Microsoft"],
    description: `Print this pattern for n=3:\n\n` +
                 `  *\n` +
                 ` * *\n` +
                 `*   *\n` +
                 `*   *\n` +
                 ` * *\n` +
                 `  *`,
    explanation: `Step 1: Upper hollow pyramid + lower mirror\n` +
                 `Step 2: Only print border stars\n` +
                 `Step 3: Complex spacing calculation`,
    output: `  *\n * *\n*   *\n*   *\n * *\n  *`,
    image: "",
    code: {
      java: `public class HollowDiamond {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 3;\n` +
            `    // Upper half\n` +
            `    for(int i = 0; i < n; i++) {\n` +
            `      for(int j = 0; j < n-i-1; j++) System.out.print(" ");\n` +
            `      System.out.print("*");\n` +
            `      for(int j = 0; j < 2*i-1; j++) System.out.print(" ");\n` +
            `      if(i>0) System.out.print("*");\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `    // Lower half\n` +
            `    for(int i = n-2; i >= 0; i--) {\n` +
            `      for(int j = 0; j < n-i-1; j++) System.out.print(" ");\n` +
            `      System.out.print("*");\n` +
            `      for(int j = 0; j < 2*i-1; j++) System.out.print(" ");\n` +
            `      if(i>0) System.out.print("*");\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_hollow_diamond(n):\n` +
              `  for i in range(n):\n` +
              `    print(" "*(n-i-1) + "*" + " "*(2*i-1) + ("*" if i>0 else ""))\n` +
              `  for i in range(n-2, -1, -1):\n` +
              `    print(" "*(n-i-1) + "*" + " "*(2*i-1) + ("*" if i>0 else ""))\n` +
              `\nprint_hollow_diamond(3)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 3;\n` +
           `  for(int i = 0; i < n; i++) {\n` +
           `    for(int j = 0; j < n-i-1; j++) cout << " ";\n` +
           `    cout << "*";\n` +
           `    for(int j = 0; j < 2*i-1; j++) cout << " ";\n` +
           `    if(i>0) cout << "*";\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  for(int i = n-2; i >= 0; i--) {\n` +
           `    for(int j = 0; j < n-i-1; j++) cout << " ";\n` +
           `    cout << "*";\n` +
           `    for(int j = 0; j < 2*i-1; j++) cout << " ";\n` +
           `    if(i>0) cout << "*";\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 22,
    title: "X Pattern",
    difficulty: "hard",
    level: "Hard",
    companies: ["Amazon", "Goldman Sachs"],
    description: `Print this pattern for n=4:\n\n` +
                 `*   *\n` +
                 ` * * \n` +
                 ` * * \n` +
                 `*   *`,
    explanation: `Step 1: Print star at first and last position\n` +
                 `Step 2: Diagonal positions (i==j or i+j==n-1)\n` +
                 `Step 3: Conditional printing`,
    output: `*   *\n * * \n * * \n*   *`,
    image: "",
    code: {
      java: `public class XPattern {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 4;\n` +
            `    for(int i = 0; i < n; i++) {\n` +
            `      for(int j = 0; j < n; j++) {\n` +
            `        if(i == j || i + j == n-1)\n` +
            `          System.out.print("*");\n` +
            `        else\n` +
            `          System.out.print(" ");\n` +
            `      }\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_x_pattern(n):\n` +
              `  for i in range(n):\n` +
              `    for j in range(n):\n` +
              `      print("*" if i == j or i + j == n-1 else " ", end="")\n` +
              `    print()\n` +
              `\nprint_x_pattern(4)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 4;\n` +
           `  for(int i = 0; i < n; i++) {\n` +
           `    for(int j = 0; j < n; j++) {\n` +
           `      if(i == j || i + j == n-1)\n` +
           `        cout << "*";\n` +
           `      else\n` +
           `        cout << " ";\n` +
           `    }\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 23,
    title: "Spiral Pattern",
    difficulty: "hard",
    level: "Hard",
    companies: ["Microsoft", "Adobe"],
    description: `Print this pattern for n=5:\n\n` +
                 `* * * * *\n` +
                 `*       *\n` +
                 `*   *   *\n` +
                 `*       *\n` +
                 `* * * * *`,
    explanation: `Step 1: Print border completely\n` +
                 `Step 2: Recursive inner spiral\n` +
                 `Step 3: 4-directional boundary tracking`,
    output: `* * * * *\n*       *\n*   *   *\n*       *\n* * * * *`,
    image: "",
    code: {
      java: `public class SpiralPattern {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 5;\n` +
            `    for(int i = 0; i < n; i++) {\n` +
            `      for(int j = 0; j < n; j++) {\n` +
            `        if(i==0 || i==n-1 || j==0 || j==n-1 ||\n` +
            `           i==2 && j==2)\n` +
            `          System.out.print("* ");\n` +
            `        else\n` +
            `          System.out.print("  ");\n` +
            `      }\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_spiral(n):\n` +
              `  for i in range(n):\n` +
              `    for j in range(n):\n` +
              `      if i==0 or i==n-1 or j==0 or j==n-1 or (i==2 and j==2):\n` +
              `        print("*", end=" ")\n` +
              `      else:\n` +
              `        print(" ", end=" ")\n` +
              `    print()\n` +
              `\nprint_spiral(5)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 5;\n` +
           `  for(int i = 0; i < n; i++) {\n` +
           `    for(int j = 0; j < n; j++) {\n` +
           `      if(i==0 || i==n-1 || j==0 || j==n-1 || (i==2 && j==2))\n` +
           `        cout << "* ";\n` +
           `      else\n` +
           `        cout << "  ";\n` +
           `    }\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 24,
    title: "Parallelogram Pattern",
    difficulty: "hard",
    level: "Hard",
    companies: ["Amazon", "Flipkart"],
    description: `Print this pattern for n=4:\n\n` +
                 `    ****\n` +
                 `   **** \n` +
                 `  ****  \n` +
                 ` ****   `,
    explanation: `Step 1: Print increasing spaces\n` +
                 `Step 2: Fixed n stars after spaces\n` +
                 `Step 3: Right-shifted parallelogram`,
    output: `    ****\n   **** \n  ****  \n ****   `,
    image: "",
    code: {
      java: `public class Parallelogram {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 4;\n` +
            `    for(int i = 0; i < n; i++) {\n` +
            `      for(int j = 0; j < i; j++) System.out.print(" ");\n` +
            `      for(int j = 0; j < n; j++) System.out.print("*");\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_parallelogram(n):\n` +
              `  for i in range(n):\n` +
              `    print(" " * i + "*" * n)\n` +
              `\nprint_parallelogram(4)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 4;\n` +
           `  for(int i = 0; i < n; i++) {\n` +
           `    for(int j = 0; j < i; j++) cout << " ";\n` +
           `    for(int j = 0; j < n; j++) cout << "*";\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 25,
    title: "Heart Pattern",
    difficulty: "hard",
    level: "Hard",
    companies: ["Google", "Meta"],
    description: `Print this pattern for n=5:\n\n` +
                 ` ** ** \n` +
                 `*  *  *\n` +
                 `*     *\n` +
                 ` *   * \n` +
                 `  * *  `,
    explanation: `Step 1: Mathematical heart equation\n` +
                 `Step 2: Complex conditional printing\n` +
                 `Step 3: Curved pattern approximation`,
    output: ` ** ** \n*  *  *\n*     *\n *   * \n  * *  `,
    image: "",
    code: {
      java: `public class HeartPattern {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 5;\n` +
            `    for(int i = 0; i < n; i++) {\n` +
            `      for(int j = 0; j < n; j++) {\n` +
            `        if((i==0 && (j==1||j==3)) ||\n` +
            `           (i==1 && (j==0||j==4)) ||\n` +
            `           (i==2 && (j==0||j==4)) ||\n` +
            `           (i==3 && (j==1||j==3)) ||\n` +
            `           (i==4 && (j==2||j==3)))\n` +
            `          System.out.print("*");\n` +
            `        else\n` +
            `          System.out.print(" ");\n` +
            `      }\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_heart(n):\n` +
              `  for i in range(n):\n` +
              `    for j in range(n):\n` +
              `      if ((i==0 and (j==1 or j==3)) or\n` +
              `          (i==1 and (j==0 or j==4)) or\n` +
              `          (i==2 and (j==0 or j==4)) or\n` +
              `          (i==3 and (j==1 or j==3)) or\n` +
              `          (i==4 and (j==2 or j==3))):\n` +
              `        print("*", end="")\n` +
              `      else:\n` +
              `        print(" ", end="")\n` +
              `    print()\n` +
              `\nprint_heart(5)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 5;\n` +
           `  for(int i = 0; i < n; i++) {\n` +
           `    for(int j = 0; j < n; j++) {\n` +
           `      if((i==0 && (j==1||j==3)) ||\n` +
           `         (i==1 && (j==0||j==4)) ||\n` +
           `         (i==2 && (j==0||j==4)) ||\n` +
           `         (i==3 && (j==1||j==3)) ||\n` +
           `         (i==4 && (j==2||j==3)))\n` +
           `        cout << "*";\n` +
           `      else\n` +
           `        cout << " ";\n` +
           `    }\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 26,
    title: "Swastika Pattern",
    difficulty: "hard",
    level: "Hard",
    companies: ["TCS", "Infosys"],
    description: `Print this pattern for n=5:\n\n` +
                 `* * * * \n` +
                 `*       \n` +
                 `*   *   \n` +
                 `      * *\n` +
                 `    * * *`,
    explanation: `Step 1: Multiple conditional regions\n` +
                 `Step 2: Traditional swastika positioning\n` +
                 `Step 3: Corner + center pattern`,
    output: `* * * * \n*       \n*   *   \n      * *\n    * * *`,
    image: "",
    code: {
      java: `public class Swastika {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 5;\n` +
            `    for(int i = 0; i < n; i++) {\n` +
            `      for(int j = 0; j < n; j++) {\n` +
            `        if(i==0 || j==0 || i==n/2 || j==n-1 ||\n` +
            `           (i==n-2 && j>=n/2) || (i==n-1 && j>=2))\n` +
            `          System.out.print("*");\n` +
            `        else\n` +
            `          System.out.print(" ");\n` +
            `      }\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_swastika(n):\n` +
              `  for i in range(n):\n` +
              `    for j in range(n):\n` +
              `      if (i==0 or j==0 or i==n//2 or j==n-1 or\n` +
              `          (i==n-2 and j>=n//2) or (i==n-1 and j>=2)):\n` +
              `        print("*", end="")\n` +
              `      else:\n` +
              `        print(" ", end="")\n` +
              `    print()\n` +
              `\nprint_swastika(5)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 5;\n` +
           `  for(int i = 0; i < n; i++) {\n` +
           `    for(int j = 0; j < n; j++) {\n` +
           `      if(i==0 || j==0 || i==n/2 || j==n-1 ||\n` +
           `         (i==n-2 && j>=n/2) || (i==n-1 && j>=2))\n` +
           `        cout << "*";\n` +
           `      else\n` +
           `        cout << " ";\n` +
           `    }\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 27,
    title: "Palindrome Pyramid",
    difficulty: "hard",
    level: "Hard",
    companies: ["Amazon", "Wipro"],
    description: `Print this pattern for n=4:\n\n` +
                 `    1    1\n` +
                 `   212   212\n` +
                 `  32123  32123\n` +
                 ` 43212344321234`,
    explanation: `Step 1: Mirror number pyramid\n` +
                 `Step 2: Two identical halves per row\n` +
                 `Step 3: Complex number sequence`,
    output: `    1    1\n   212   212\n  32123  32123\n 43212344321234`,
    image: "",
    code: {
      java: `public class PalindromePyramid {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 4;\n` +
            `    for(int i = 0; i < n; i++) {\n` +
            `      for(int j = 0; j < n-i-1; j++) System.out.print(" ");\n` +
            `      for(int j = i; j >= 1; j--) System.out.print(j);\n` +
            `      for(int j = 2; j <= i+1; j++) System.out.print(j);\n` +
            `      System.out.print("  ");\n` +
            `      for(int j = i; j >= 1; j--) System.out.print(j);\n` +
            `      for(int j = 2; j <= i+1; j++) System.out.print(j);\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_palindrome_pyramid(n):\n` +
              `  for i in range(n):\n` +
              `    left = "".join(str(j) for j in range(i, 0, -1)) + "".join(str(j) for j in range(2, i+2))\n` +
              `    print(" " * (n-i-1) + left + "  " + left)\n` +
              `\nprint_palindrome_pyramid(4)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 4;\n` +
           `  for(int i = 0; i < n; i++) {\n` +
           `    for(int j = 0; j < n-i-1; j++) cout << " ";\n` +
           `    for(int j = i; j >= 1; j--) cout << j;\n` +
           `    for(int j = 2; j <= i+1; j++) cout << j;\n` +
           `    cout << "  ";\n` +
           `    for(int j = i; j >= 1; j--) cout << j;\n` +
           `    for(int j = 2; j <= i+1; j++) cout << j;\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 28,
    title: "Rhombus Pattern",
    difficulty: "hard",
    level: "Hard",
    companies: ["Microsoft", "HCL"],
    description: `Print this pattern for n=5:\n\n` +
                 `    *****\n` +
                 `   ******\n` +
                 `  *******\n` +
                 ` ******* \n` +
                 `  ****** \n` +
                 `   ***** `,
    explanation: `Step 1: Increasing then decreasing stars\n` +
                 `Step 2: Fixed slant with spaces\n` +
                 `Step 3: Diamond with flat sides`,
    output: `    *****\n   ******\n  *******\n ******* \n  ****** \n   ***** `,
    image: "",
    code: {
      java: `public class Rhombus {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 5;\n` +
            `    for(int i = 0; i < n; i++) {\n` +
            `      for(int j = 0; j < i; j++) System.out.print(" ");\n` +
            `      for(int j = 0; j < n+i; j++) System.out.print("*");\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `    for(int i = n-2; i >= 0; i--) {\n` +
            `      for(int j = 0; j < i; j++) System.out.print(" ");\n` +
            `      for(int j = 0; j < n+i; j++) System.out.print("*");\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_rhombus(n):\n` +
              `  for i in range(n):\n` +
              `    print(" " * i + "*" * (n+i))\n` +
              `  for i in range(n-2, -1, -1):\n` +
              `    print(" " * i + "*" * (n+i))\n` +
              `\nprint_rhombus(5)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 5;\n` +
           `  for(int i = 0; i < n; i++) {\n` +
           `    for(int j = 0; j < i; j++) cout << " ";\n` +
           `    for(int j = 0; j < n+i; j++) cout << "*";\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  for(int i = n-2; i >= 0; i--) {\n` +
           `    for(int j = 0; j < i; j++) cout << " ";\n` +
           `    for(int j = 0; j < n+i; j++) cout << "*";\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 29,
    title: "Diagonal Mirror",
    difficulty: "hard",
    level: "Hard",
    companies: ["Google", "Accenture"],
    description: `Print this pattern for n=4:\n\n` +
                 `****\n ***\n  **\n   *`,
    explanation: `Step 1: Diagonal space calculation\n` +
                 `Step 2: Decreasing stars with offset\n` +
                 `Step 3: Perfect diagonal alignment`,
    output: `****\n ***\n  **\n   *`,
    image: "",
    code: {
      java: `public class DiagonalMirror {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 4;\n` +
            `    for(int i = 0; i < n; i++) {\n` +
            `      for(int j = 0; j < i; j++) System.out.print(" ");\n` +
            `      for(int j = i; j < n; j++) System.out.print("*");\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_diagonal_mirror(n):\n` +
              `  for i in range(n):\n` +
              `    print(" " * i + "*" * (n-i))\n` +
              `\nprint_diagonal_mirror(4)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 4;\n` +
           `  for(int i = 0; i < n; i++) {\n` +
           `    for(int j = 0; j < i; j++) cout << " ";\n` +
           `    for(int j = i; j < n; j++) cout << "*";\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  },
  {
    id: 30,
    title: "Complex Star Cross",
    difficulty: "hard",
    level: "Hard",
    companies: ["Amazon", "Microsoft"],
    description: `Print this pattern for n=5:\n\n` +
                 `*   *   *\n` +
                 `    *    \n` +
                 `* * * * *\n` +
                 `    *    \n` +
                 `*   *   *`,
    explanation: `Step 1: Multiple diagonal + center logic\n` +
                 `Step 2: Cross pattern with center intersection\n` +
                 `Step 3: Advanced conditional printing`,
    output: `*   *   *\n    *    \n* * * * *\n    *    \n*   *   *`,
    image: "",
    code: {
      java: `public class StarCross {\n` +
            `  public static void main(String[] args) {\n` +
            `    int n = 5;\n` +
            `    for(int i = 0; i < n; i++) {\n` +
            `      for(int j = 0; j < n; j++) {\n` +
            `        if(i==0 || i==n-1 || i==n/2 || j==0 || j==n-1 || j==n/2)\n` +
            `          System.out.print("*");\n` +
            `        else\n` +
            `          System.out.print(" ");\n` +
            `      }\n` +
            `      System.out.println();\n` +
            `    }\n` +
            `  }\n` +
            `}`,
      python: `def print_star_cross(n):\n` +
              `  for i in range(n):\n` +
              `    for j in range(n):\n` +
              `      if i==0 or i==n-1 or i==n//2 or j==0 or j==n-1 or j==n//2:\n` +
              `        print("*", end="")\n` +
              `      else:\n` +
              `        print(" ", end="")\n` +
              `    print()\n` +
              `\nprint_star_cross(5)`,
      cpp: `#include <iostream>\n` +
           `using namespace std;\n` +
           `\n` +
           `int main() {\n` +
           `  int n = 5;\n` +
           `  for(int i = 0; i < n; i++) {\n` +
           `    for(int j = 0; j < n; j++) {\n` +
           `      if(i==0 || i==n-1 || i==n/2 || j==0 || j==n-1 || j==n/2)\n` +
           `        cout << "*";\n` +
           `      else\n` +
           `        cout << " ";\n` +
           `    }\n` +
           `    cout << endl;\n` +
           `  }\n` +
           `  return 0;\n` +
           `}`
    }
  }
];

