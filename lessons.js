/*
 * 파이스텝 레슨 데이터
 * 레슨 흐름(가네 9단계 기반): intro(흥미 유발 + 학습 목표) → 지난 내용 떠올리기(recall)
 *   → concept(개념 설명) → example(예제) → 개념 확인 문제(check) → 응용 문제(apply) → summary(요약)
 * 문제 kind: ox | mc | short | order
 *   - ox: answer는 true(O) 또는 false(X)
 *   - mc: options 배열, answer는 정답 번호(0부터)
 *   - short: answers 배열(허용 답안). 앞뒤 공백과 연속 공백은 무시하고 채점
 *   - order: items 배열(정답 순서대로 작성, 화면에서는 섞여서 나옴)
 * 챕터의 keyTest: 챕터 건너뛰기 테스트에 나오는 그 챕터의 핵심 문제(1~8챕터)
 * example의 colab(선택): "코랩에서 직접 해 보기"에 복사할 코드가 code와 다를 때 사용(예: turtle)
 * 글 안의 `백틱`은 코드 글꼴로 표시됩니다.
 */
const CHAPTERS = [
  {
    id: 1,
    title: "파이썬이란?",
    desc: "프로그래밍과 첫 코드",
    color: "green",
    keyTest: {
      "type": "quiz",
      "stage": "key",
      "kind": "mc",
      "question": "화면에 파이썬을 올바르게 출력하는 코드는?",
      "options": [
        "`Print(\"파이썬\")`",
        "`print(파이썬)`",
        "`print(\"파이썬\")`",
        "`print \"파이썬\"`"
      ],
      "answer": 2,
      "explanation": "print는 소문자로 쓰고, 글자는 따옴표로 감싸고, 괄호 안에 넣어요. (1챕터 핵심: print와 문자열)"
    },
    lessons: [
      {
        id: "1-1",
        title: "프로그래밍과 파이썬",
        steps: [
          {
            type: "intro",
            hook: "유튜브 추천 영상, 인스타그램 필터, 급식 메뉴 앱. 이것들의 공통점은 무엇일까요? 모두 누군가 쓴 프로그램이 있어서 작동해요.",
            goal: "프로그래밍이 무엇이고, 왜 파이썬으로 시작하는지 배워요."
          },
          {
            type: "concept",
            points: [
              "프로그램은 컴퓨터가 따라 할 명령을 순서대로 적은 것이고, 이걸 쓰는 일이 프로그래밍(코딩)이에요.",
              "컴퓨터는 사람 말을 바로 알아듣지 못해서, 프로그래밍 언어로 명령해요.",
              "파이썬은 문법이 영어 문장처럼 간단해서 입문용으로 많이 쓰이고, 데이터 분석·인공지능·웹·자동화에도 쓰여요.",
              "컴퓨터는 명령을 **위에서 아래로, 한 줄씩** 실행해요."
            ]
          },
          {
            type: "example",
            text: "라면 끓이기를 순서대로 적으면 이미 프로그램이에요. 순서가 바뀌면 결과도 달라져요.",
            code: "print(\"물 500ml 넣기\")\nprint(\"물 끓이기\")\nprint(\"면과 스프 넣기\")\nprint(\"4분 더 끓이기\")",
            output: "물 500ml 넣기\n물 끓이기\n면과 스프 넣기\n4분 더 끓이기"
          },
          {
            type: "quiz", stage: "check", kind: "ox",
            question: "컴퓨터는 한국어 문장을 그대로 알아듣고 실행할 수 있다.",
            answer: false,
            explanation: "컴퓨터는 프로그래밍 언어로 쓴 명령만 실행할 수 있어요. 그래서 파이썬 같은 언어를 배워요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "프로그램에 대한 설명으로 알맞은 것은?",
            options: ["컴퓨터 부품의 이름", "컴퓨터가 따라 할 명령을 순서대로 적은 것", "인터넷 주소", "컴퓨터의 전원 장치"],
            answer: 1,
            explanation: "프로그램은 명령의 모음이에요. 라면 레시피처럼 순서가 중요해요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "파이썬이 입문용으로 많이 쓰이는 이유는?",
            options: ["문법이 간단하고 읽기 쉽다", "게임에서만 쓸 수 있다", "유료 프로그램이다", "숫자만 다룰 수 있다"],
            answer: 0,
            explanation: "파이썬은 무료이고 문법이 영어 문장처럼 쉽지만, 인공지능과 데이터 분석에도 쓸 만큼 강력해요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드를 실행하면 첫째 줄에 무엇이 나올까요?",
            code: "print(\"1교시 수학\")\nprint(\"2교시 영어\")",
            answers: ["1교시 수학"],
            explanation: "코드는 위에서 아래로 실행돼요. 그래서 첫 줄의 명령이 먼저 출력돼요."
          },
          {
            type: "quiz", stage: "apply", kind: "order",
            question: "\"등교 준비\" 프로그램이에요. 올바른 순서로 놓아 보세요.",
            items: ["print(\"일어나기\")", "print(\"교복 입기\")", "print(\"집을 나서기\")"],
            explanation: "컴퓨터는 적힌 순서대로만 실행해요. 순서를 정하는 것도 프로그래밍의 일이에요."
          },
          {
            type: "summary",
            text: "프로그램은 컴퓨터에게 주는 순서 있는 명령이고, 파이썬은 그 명령을 쉽게 쓸 수 있는 언어예요."
          }
        ]
      },
      {
        id: "1-2",
        title: "첫 코드 print()",
        steps: [
          {
            type: "intro",
            hook: "프로그래머들이 새 언어를 배울 때 가장 먼저 쓰는 코드가 있어요. 화면에 \"Hello, World!\"를 띄우는 코드예요. 오늘 여러분도 써 볼 거예요.",
            goal: "`print()`로 화면에 글자와 숫자를 출력하는 법을 배워요."
          },
          {
            type: "quiz", stage: "recall", kind: "ox",
            question: "컴퓨터는 코드를 위에서 아래로, 한 줄씩 실행한다.",
            answer: true,
            explanation: "1-1에서 배운 대로 코드는 적힌 순서대로 실행돼요."
          },
          {
            type: "concept",
            points: [
              "`print()`는 괄호 안의 내용을 화면에 보여 주는 명령이에요.",
              "글자(문자열)는 따옴표로 감싸요. 큰따옴표 `\"\"`와 작은따옴표 `''` 모두 돼요.",
              "숫자는 따옴표 없이 쓰고, 계산 결과를 바로 출력할 수 있어요.",
              "`print()`를 한 번 쓸 때마다 한 줄씩 출력돼요."
            ]
          },
          {
            type: "example",
            text: "세 줄의 코드가 세 줄의 결과를 만들어요.",
            code: "print(\"Hello, World!\")\nprint(\"오늘 급식은 카레\")\nprint(85 + 90)",
            output: "Hello, World!\n오늘 급식은 카레\n175"
          },
          {
            type: "quiz", stage: "check", kind: "ox",
            question: "`print()`로 글자를 출력할 때는 따옴표로 감싸야 한다.",
            answer: true,
            explanation: "따옴표가 없으면 파이썬은 그 글자를 명령어나 이름으로 생각해서 오류가 나요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "화면에 안녕을 올바르게 출력하는 코드는?",
            options: ["`print(안녕)`", "`Print(\"안녕\")`", "`print(\"안녕\")`", "`print \"안녕\"`"],
            answer: 2,
            explanation: "①은 따옴표가 없고, ②는 대문자 P라서 틀려요. 파이썬은 대소문자를 구분해요. ④는 괄호가 없어요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "`print(3 + 4)`의 실행 결과는?",
            options: ["3 + 4", "7", "34", "오류"],
            answer: 1,
            explanation: "따옴표가 없는 숫자는 계산되어서 7이 출력돼요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "print(\"3 + 4\")",
            answers: ["3 + 4"],
            explanation: "따옴표 안에 있으면 계산하지 않고 글자 그대로 출력해요. 바로 앞 문제와 비교해 보세요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "국어 92점과 수학 88점의 합계를 출력하려고 해요. 빈칸에 들어갈 기호는?",
            code: "print(92 ___ 88)",
            answers: ["+"],
            explanation: "`print()` 안에서 바로 더하기를 할 수 있어요. 실행하면 180이 출력돼요."
          },
          {
            type: "summary",
            text: "`print()`는 화면에 출력하는 명령이고, 글자는 따옴표 안에, 숫자와 계산은 따옴표 없이 써요."
          }
        ]
      },
      {
        id: "1-3",
        title: "주석과 오류 읽기",
        steps: [
          {
            type: "intro",
            hook: "빨간 오류 메시지가 뜨면 당황스럽죠? 사실 오류 메시지는 파이썬이 \"여기가 이래서 틀렸어\"라고 알려 주는 힌트예요.",
            goal: "코드에 메모를 남기는 주석과, 오류 메시지를 읽는 법을 배워요."
          },
          {
            type: "quiz", stage: "recall", kind: "mc",
            question: "`print(\"10 + 5\")`의 실행 결과는?",
            options: ["15", "10 + 5", "오류"],
            answer: 1,
            explanation: "따옴표 안의 내용은 계산하지 않고 글자 그대로 출력해요."
          },
          {
            type: "concept",
            points: [
              "주석은 `#` 뒤에 쓰는 메모예요. 파이썬은 `#` 뒤의 내용을 실행하지 않고 건너뛰어요.",
              "주석은 코드가 무슨 일을 하는지 나중의 나와 친구에게 설명할 때 써요.",
              "오류 메시지는 **줄 번호(line)**와 **마지막 줄의 오류 이름**만 보면 돼요.",
              "`SyntaxError`는 문법이 틀렸다는 뜻이에요. 따옴표나 괄호를 빠뜨렸을 때 자주 나요.",
              "`NameError`는 모르는 이름이라는 뜻이에요. 철자를 틀렸거나 글자에 따옴표를 안 썼을 때 나요."
            ]
          },
          {
            type: "example",
            text: "실행하면 180이 출력된 뒤, 3번 줄에서 오류가 나요. P를 소문자로 고치면 돼요.",
            code: "# 시험 점수 합계를 출력하는 프로그램\nprint(92 + 88)  # 국어 + 수학\nPrint(\"끝\")",
            output: "180\nNameError: name 'Print' is not defined",
            error: true
          },
          {
            type: "quiz", stage: "check", kind: "ox",
            question: "`#` 뒤에 쓴 내용도 화면에 출력된다.",
            answer: false,
            explanation: "`#` 뒤는 주석이라 파이썬이 실행하지 않고 건너뛰어요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "`print(\"안녕)`을 실행하면 어떤 오류가 날까요?",
            options: ["SyntaxError", "NameError", "오류 없음"],
            answer: 0,
            explanation: "닫는 따옴표가 빠져서 문법이 틀렸어요. 따옴표는 항상 쌍으로 써요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "오류 메시지에서 가장 먼저 봐야 할 것은?",
            options: ["글자 색깔", "줄 번호와 마지막 줄의 오류 이름", "메시지 길이"],
            answer: 1,
            explanation: "줄 번호는 어디가, 오류 이름은 무엇이 틀렸는지 알려 줘요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "# print(\"안녕\")\nprint(\"반가워\")",
            answers: ["반가워"],
            explanation: "첫 줄은 맨 앞에 `#`이 있어서 전체가 주석이에요. 그래서 둘째 줄만 출력돼요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "`print(안녕)`을 실행했더니 NameError가 났어요. 안녕 양쪽에 넣어야 할 기호는?",
            code: "print(___안녕___)",
            answers: ["\"", "'", "\"\"", "''"],
            explanation: "따옴표가 없으면 파이썬은 안녕을 모르는 이름으로 생각해요. 글자는 따옴표로 감싸야 해요."
          },
          {
            type: "summary",
            text: "`#`은 실행되지 않는 메모이고, 오류가 나면 줄 번호와 오류 이름부터 확인해요."
          }
        ]
      }
    ]
  },
  {
    id: 2,
    title: "입력과 출력",
    desc: "print() 꾸미기, 변수, input()",
    color: "blue",
    keyTest: {
      "type": "quiz",
      "stage": "key",
      "kind": "short",
      "question": "아래 코드의 실행 결과를 써 보세요.",
      "code": "name = \"하린\"\nprint(\"안녕\", name, sep=\"~\")",
      "answers": [
        "안녕~하린"
      ],
      "explanation": "변수 name에는 하린이 들어 있고, sep=\"~\"라서 값 사이에 빈칸 대신 ~가 들어가요. (2챕터 핵심: 변수와 print 꾸미기)"
    },
    lessons: [
      {
        id: "2-1",
        title: "print() 꾸미기",
        steps: [
          {
            type: "intro",
            hook: "카톡 프로필에 \"2026-12-10 D-DAY\"처럼 날짜를 깔끔하게 쓰고 싶을 때가 있죠? print()도 원하는 모양으로 꾸밀 수 있어요.",
            goal: "`print()`로 여러 값을 한 번에 출력하고, `sep`과 `end`로 모양을 바꾸는 법을 배워요."
          },
          {
            type: "quiz", stage: "recall", kind: "mc",
            question: "`print(\"5 + 5\")`의 실행 결과는?",
            options: ["10", "5 + 5", "오류"],
            answer: 1,
            explanation: "1챕터에서 배운 대로, 따옴표 안의 내용은 계산하지 않고 글자 그대로 출력해요."
          },
          {
            type: "concept",
            points: [
              "`print()` 안에 쉼표로 여러 값을 넣으면 한 줄에 이어서 출력되고, 값 사이에 **빈칸 한 개**가 들어가요.",
              "`sep`은 값 사이에 넣을 글자를 정해요. `sep=\"-\"`라고 쓰면 빈칸 대신 `-`가 들어가요.",
              "`end`는 출력이 끝난 뒤에 붙일 글자를 정해요. 기본값은 줄바꿈이라서 print()마다 새 줄에 출력돼요.",
              "`end=\"\"`처럼 쓰면 줄을 바꾸지 않고 다음 print()가 바로 이어서 출력돼요."
            ]
          },
          {
            type: "example",
            text: "같은 값도 sep과 end에 따라 다르게 출력돼요.",
            code: "print(\"이름:\", \"민준\", \"학년:\", 1)\nprint(2026, 12, 10, sep=\"-\")\nprint(\"하나\", end=\" \")\nprint(\"둘\")",
            output: "이름: 민준 학년: 1\n2026-12-10\n하나 둘"
          },
          {
            type: "quiz", stage: "check", kind: "ox",
            question: "`print(\"A\", \"B\")`를 실행하면 A와 B 사이에 빈칸이 하나 들어간다.",
            answer: true,
            explanation: "쉼표로 나눈 값 사이에는 기본으로 빈칸 한 개가 들어가요. 이 빈칸을 바꾸는 것이 sep이에요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "`print(\"010\", \"1234\", \"5678\", sep=\"-\")`의 실행 결과는?",
            options: ["010 1234 5678", "01012345678", "010-1234-5678", "-010-1234-5678-"],
            answer: 2,
            explanation: "sep은 값과 값 사이에만 들어가요. 맨 앞과 맨 뒤에는 붙지 않아요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "`end`를 따로 쓰지 않았을 때 print()가 끝에 붙이는 것은?",
            options: ["빈칸", "줄바꿈", "쉼표", "아무것도 안 붙인다"],
            answer: 1,
            explanation: "end의 기본값은 줄바꿈이에요. 그래서 print()를 쓸 때마다 다음 줄로 넘어가요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "print(\"파이\", \"썬\", sep=\"\")",
            answers: ["파이썬"],
            explanation: "sep에 빈 문자열을 넣으면 값 사이에 아무것도 들어가지 않아서 두 글자가 딱 붙어요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "두 줄이 아니라 한 줄에 AB가 출력되도록 빈칸을 채워 보세요.",
            code: "print(\"A\", end=___)\nprint(\"B\")",
            answers: ["\"\"", "''"],
            explanation: "`end=\"\"`로 줄바꿈을 없애면 다음 print()가 같은 줄에 이어서 출력돼요."
          },
          {
            type: "summary",
            text: "쉼표로 여러 값을 한 줄에 출력하고, `sep`은 값 사이, `end`는 출력 끝에 붙는 글자를 정해요."
          }
        ]
      },
      {
        id: "2-2",
        title: "변수에 값 저장하기",
        steps: [
          {
            type: "intro",
            hook: "게임은 내 닉네임과 점수를 어떻게 기억할까요? 값에 이름표를 붙여 저장해 두기 때문이에요. 이 이름표를 변수라고 해요.",
            goal: "변수를 만들고, 값을 저장하고, 바꾸는 법을 배워요."
          },
          {
            type: "quiz", stage: "recall", kind: "mc",
            question: "`print(\"a\", \"b\", sep=\"*\")`의 실행 결과는?",
            options: ["a b", "a*b", "*a*b*", "ab"],
            answer: 1,
            explanation: "sep은 값 사이에 들어가는 글자예요. 그래서 a와 b 사이에만 *가 들어가요."
          },
          {
            type: "concept",
            points: [
              "변수는 값에 붙이는 **이름표**예요. `score = 95`라고 쓰면 95에 score라는 이름이 붙어요.",
              "`=`는 \"같다\"가 아니라 **오른쪽 값을 왼쪽 이름에 저장하라**는 뜻이에요.",
              "변수 이름은 영어, 숫자, `_`로 만들 수 있어요. 숫자로 시작하거나 띄어쓰기를 넣을 수는 없어요.",
              "같은 변수에 새 값을 넣으면 이전 값은 사라지고 새 값으로 바뀌어요.",
              "변수를 출력할 때는 따옴표 없이 `print(score)`처럼 써요. 따옴표를 쓰면 이름이 글자 그대로 나와요."
            ]
          },
          {
            type: "example",
            text: "score에 5를 더한 값을 다시 score에 저장하면 점수가 올라가요.",
            code: "name = \"민서\"\nscore = 95\nprint(name, score)\nscore = score + 5\nprint(score)",
            output: "민서 95\n100"
          },
          {
            type: "quiz", stage: "check", kind: "ox",
            question: "파이썬에서 `=`는 양쪽 값이 같다는 뜻이다.",
            answer: false,
            explanation: "`=`는 오른쪽 값을 왼쪽 변수에 저장하라는 명령이에요. 같은지 비교하는 기호는 3챕터에서 배울 `==`예요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "변수 이름으로 쓸 수 **없는** 것은?",
            options: ["`my_score`", "`score2`", "`2score`", "`total`"],
            answer: 2,
            explanation: "변수 이름은 숫자로 시작할 수 없어요. `score2`처럼 숫자를 뒤에 붙이는 것은 괜찮아요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "`age = 17` 다음에 `print(\"age\")`를 실행하면?",
            options: ["17", "age", "오류"],
            answer: 1,
            explanation: "따옴표로 감싸면 변수가 아니라 글자 age가 그대로 출력돼요. 17을 보려면 `print(age)`라고 써야 해요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "x = 3\nx = x + 2\nprint(x)",
            answers: ["5"],
            explanation: "오른쪽 `x + 2`를 먼저 계산하면 5이고, 그 값을 다시 x에 저장해요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "a = 10\na = 20\nprint(a)",
            answers: ["20"],
            explanation: "새 값을 넣으면 이전 값 10은 사라지고 20으로 바뀌어요."
          },
          {
            type: "summary",
            text: "변수는 값에 붙인 이름표이고, `=`는 오른쪽 값을 왼쪽 변수에 저장해요. 새 값을 넣으면 값이 바뀌어요."
          }
        ]
      },
      {
        id: "2-3",
        title: "input()으로 입력받기",
        steps: [
          {
            type: "intro",
            hook: "키오스크는 \"메뉴를 고르세요\"라고 묻고 내 대답을 기다려요. 프로그램이 사용자에게 질문하고 대답을 받으려면 input()을 써요.",
            goal: "`input()`으로 키보드 입력을 받아 변수에 저장하는 법을 배워요."
          },
          {
            type: "quiz", stage: "recall", kind: "ox",
            question: "같은 변수에 새 값을 넣으면 이전 값은 사라진다.",
            answer: true,
            explanation: "변수에는 값이 하나만 저장돼요. 새 값을 넣으면 이전 값은 덮어써져요."
          },
          {
            type: "concept",
            points: [
              "`input()`은 사용자가 키보드로 입력하고 Enter를 누를 때까지 기다렸다가, 입력한 내용을 가져와요.",
              "괄호 안에 쓴 글자는 질문(안내 문구)으로 화면에 먼저 보여져요.",
              "받은 값은 `name = input(\"이름: \")`처럼 변수에 저장해서 써요.",
              "input()으로 받은 값은 숫자를 입력해도 **항상 문자열(글자)**이에요.",
              "숫자로 계산하려면 `int(input())`처럼 `int()`로 감싸서 정수로 바꿔요. 자세한 내용은 3챕터에서 배워요."
            ]
          },
          {
            type: "example",
            text: "실행하면 질문이 나오고 입력을 기다려요. 지우와 16을 입력했을 때의 결과예요.",
            code: "name = input(\"이름이 뭐예요? \")\nage = int(input(\"몇 살이에요? \"))\nprint(name, \"님, 반가워요!\")\nprint(\"내년에는\", age + 1, \"살이네요.\")",
            output: "이름이 뭐예요? 지우\n몇 살이에요? 16\n지우 님, 반가워요!\n내년에는 17 살이네요."
          },
          {
            type: "quiz", stage: "check", kind: "ox",
            question: "input()으로 받은 값은 숫자를 입력해도 문자열이다.",
            answer: true,
            explanation: "input()은 입력한 내용을 항상 글자로 가져와요. 계산하려면 int()로 바꿔야 해요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "`input(\"좋아하는 과목: \")`에서 괄호 안 글자의 역할은?",
            options: ["입력값의 기본값", "화면에 보여 주는 안내 문구", "변수 이름", "주석"],
            answer: 1,
            explanation: "괄호 안 글자는 사용자에게 무엇을 입력할지 알려 주는 질문으로 화면에 나와요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "입력받은 숫자로 더하기를 하려면 input()을 무엇으로 감싸야 할까요?",
            options: ["`print()`", "`int()`", "`len()`", "감쌀 필요 없다"],
            answer: 1,
            explanation: "`int()`는 문자열을 정수로 바꿔 줘요. 그래야 숫자끼리 계산할 수 있어요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드를 실행하고 하늘을 입력했어요. 둘째 줄에 출력되는 내용을 써 보세요.",
            code: "name = input(\"이름: \")\nprint(\"안녕,\", name)",
            answers: ["안녕, 하늘"],
            explanation: "입력한 하늘이 name에 저장되고, 쉼표로 이어서 출력하니 사이에 빈칸이 들어가요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "입력한 나이에 1을 더해 출력하려고 해요. 빈칸에 들어갈 함수 이름은?",
            code: "age = ___(input(\"나이: \"))\nprint(age + 1)",
            answers: ["int"],
            explanation: "input()의 결과는 문자열이라서 int()로 정수로 바꿔야 1을 더할 수 있어요."
          },
          {
            type: "summary",
            text: "`input()`은 사용자 입력을 문자열로 받아 오고, 숫자로 계산하려면 `int()`로 바꿔요."
          }
        ]
      }
    ]
  },
  {
    id: 3,
    title: "자료형",
    desc: "숫자, 문자열, 참과 거짓",
    color: "purple",
    keyTest: {
      "type": "quiz",
      "stage": "key",
      "kind": "short",
      "question": "아래 코드의 실행 결과를 써 보세요.",
      "code": "print(len(\"abc\") + 7 // 2)",
      "answers": [
        "6"
      ],
      "explanation": "len(\"abc\")는 3, 7 // 2는 몫 3이라서 3 + 3 = 6이에요. (3챕터 핵심: 문자열 길이와 숫자 계산)"
    },
    lessons: [
      {
        id: "3-1",
        title: "숫자와 계산",
        steps: [
          {
            type: "intro",
            hook: "피자 8조각을 3명이 똑같이 나누면 한 명당 몇 조각이고, 몇 조각이 남을까요? 파이썬은 이런 계산을 기호 하나로 해 줘요.",
            goal: "정수와 실수, 그리고 `/`, `//`, `%`, `**` 같은 계산 기호를 배워요."
          },
          {
            type: "quiz", stage: "recall", kind: "mc",
            question: "input()으로 받은 값의 자료형은?",
            options: ["항상 정수", "항상 문자열", "입력한 내용에 따라 다르다"],
            answer: 1,
            explanation: "2챕터에서 배운 대로 input()은 항상 문자열을 가져와요."
          },
          {
            type: "concept",
            points: [
              "자료형은 값의 종류예요. `type()`으로 확인할 수 있어요.",
              "정수(`int`)는 소수점이 없는 수(3, -5), 실수(`float`)는 소수점이 있는 수(3.14, 2.0)예요.",
              "`/`는 나누기예요. 결과는 항상 실수라서 `6 / 2`는 `3.0`이에요.",
              "`//`는 몫, `%`는 나머지예요. 짝수인지 확인할 때 `% 2`를 자주 써요.",
              "`**`는 거듭제곱이에요. `2 ** 3`은 2를 세 번 곱한 8이에요."
            ]
          },
          {
            type: "example",
            text: "피자 8조각을 3명이 나누는 계산이에요.",
            code: "print(8 / 3)\nprint(8 // 3)  # 한 명당 조각 수\nprint(8 % 3)   # 남는 조각 수\nprint(2 ** 3)\nprint(type(3.14))",
            output: "2.6666666666666665\n2\n2\n8\n<class 'float'>"
          },
          {
            type: "quiz", stage: "check", kind: "ox",
            question: "`3.0`은 정수(int)이다.",
            answer: false,
            explanation: "소수점이 붙어 있으면 값이 3과 같아도 실수(float)예요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "`10 % 3`의 결과는?",
            options: ["3", "1", "3.33", "0"],
            answer: 1,
            explanation: "10을 3으로 나누면 몫은 3, 나머지는 1이에요. `%`는 나머지를 구해요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "어떤 수 n이 짝수인지 알아보려면 어떤 계산을 해야 할까요?",
            options: ["`n / 2`", "`n ** 2`", "`n % 2`", "`n + 2`"],
            answer: 2,
            explanation: "2로 나눈 나머지가 0이면 짝수, 1이면 홀수예요. 4챕터 조건문에서 자주 써요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "print(17 // 5)",
            answers: ["3"],
            explanation: "17을 5로 나누면 몫이 3, 나머지가 2예요. `//`는 몫만 구해요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "print(6 / 2)",
            answers: ["3.0"],
            explanation: "`/`의 결과는 나누어떨어져도 항상 실수라서 3.0이 나와요."
          },
          {
            type: "summary",
            text: "숫자는 정수와 실수로 나뉘고, `/`는 나누기, `//`는 몫, `%`는 나머지, `**`는 거듭제곱이에요."
          }
        ]
      },
      {
        id: "3-2",
        title: "문자열 다루기",
        steps: [
          {
            type: "intro",
            hook: "\"ㅋ\"를 100번 쓰고 싶다면 키보드를 100번 눌러야 할까요? 파이썬에서는 `\"ㅋ\" * 100` 한 줄이면 돼요.",
            goal: "문자열을 더하고, 반복하고, 길이를 재고, 한 글자씩 꺼내는 법을 배워요."
          },
          {
            type: "quiz", stage: "recall", kind: "mc",
            question: "`print(2 ** 4)`의 실행 결과는?",
            options: ["8", "6", "16", "24"],
            answer: 2,
            explanation: "`**`는 거듭제곱이에요. 2를 네 번 곱하면 16이에요."
          },
          {
            type: "concept",
            points: [
              "문자열(`str`)은 따옴표로 감싼 글자예요. 숫자도 따옴표 안에 있으면 문자열이에요.",
              "`+`는 문자열을 이어 붙이고, `*`는 문자열을 반복해요.",
              "`len()`은 문자열의 길이(글자 수)를 알려 줘요. 띄어쓰기도 한 글자로 세요.",
              "`문자열[번호]`로 한 글자를 꺼낼 수 있어요. 번호는 **0부터** 시작해요.",
              "문자열과 숫자는 `+`로 바로 붙일 수 없어요. `str()`로 숫자를 문자열로 바꿔서 붙여요."
            ]
          },
          {
            type: "example",
            text: "문자열로 할 수 있는 여러 가지 일이에요.",
            code: "a = \"파이\"\nb = \"썬\"\nprint(a + b)\nprint(\"ㅋ\" * 5)\nword = \"python\"\nprint(len(word))\nprint(word[0])\nprint(\"나이: \" + str(17))",
            output: "파이썬\nㅋㅋㅋㅋㅋ\n6\np\n나이: 17"
          },
          {
            type: "quiz", stage: "check", kind: "ox",
            question: "`\"3\" + \"4\"`의 결과는 `7`이다.",
            answer: false,
            explanation: "따옴표 안의 3과 4는 글자라서 계산하지 않고 이어 붙여요. 결과는 \"34\"예요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "`word = \"hello\"`일 때 `word[1]`은?",
            options: ["h", "e", "l", "o"],
            answer: 1,
            explanation: "번호는 0부터 세요. h가 0번, e가 1번이에요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "`print(\"나이: \" + 17)`을 실행하면 오류가 나요. 올바르게 고친 것은?",
            options: ["`print(\"나이: \" + int(17))`", "`print(\"나이: \" + str(17))`", "`print(\"나이: \" - 17)`"],
            answer: 1,
            explanation: "문자열과 숫자는 `+`로 붙일 수 없어서 TypeError가 나요. `str()`로 숫자를 문자열로 바꿔야 해요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "print(\"하\" * 3)",
            answers: ["하하하"],
            explanation: "문자열에 숫자를 곱하면 그 횟수만큼 반복해서 이어 붙여요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "print(len(\"안녕 파이썬\"))",
            answers: ["6"],
            explanation: "안, 녕, 띄어쓰기, 파, 이, 썬으로 6글자예요. 띄어쓰기도 한 글자로 세요."
          },
          {
            type: "summary",
            text: "문자열은 `+`로 잇고 `*`로 반복하며, `len()`으로 길이를 재고 `[번호]`로 0번부터 한 글자씩 꺼내요."
          }
        ]
      },
      {
        id: "3-3",
        title: "참과 거짓, 형 변환",
        steps: [
          {
            type: "intro",
            hook: "\"19세 이상인가요?\"라는 질문의 답은 예 또는 아니요, 둘 중 하나예요. 컴퓨터도 이런 질문에 True(참)나 False(거짓)로 답해요.",
            goal: "참과 거짓을 나타내는 `bool` 자료형, 비교 연산자, 그리고 자료형을 바꾸는 법을 배워요."
          },
          {
            type: "quiz", stage: "recall", kind: "mc",
            question: "`print(\"12\" + \"3\")`의 실행 결과는?",
            options: ["15", "123", "오류"],
            answer: 1,
            explanation: "따옴표 안의 숫자는 문자열이라서 이어 붙여져요."
          },
          {
            type: "concept",
            points: [
              "`bool`은 `True`(참)와 `False`(거짓) 두 값만 있는 자료형이에요. 첫 글자는 꼭 대문자로 써요.",
              "비교 연산자: `==` 같다, `!=` 다르다, `>` 크다, `<` 작다, `>=` 크거나 같다, `<=` 작거나 같다.",
              "비교한 결과는 True 또는 False예요. 4챕터 조건문에서 이 값을 써요.",
              "`=`는 저장, `==`는 비교예요. 헷갈리지 않게 조심해요.",
              "형 변환: `int(\"5\")`는 정수 5, `float(\"3.5\")`는 실수 3.5, `str(10)`은 문자열 \"10\"으로 바꿔요."
            ]
          },
          {
            type: "example",
            text: "나이 비교와 형 변환을 함께 해 봐요.",
            code: "age = 17\nprint(age >= 19)\nprint(age == 17)\nprint(int(\"5\") + 3)\nprint(str(5) + \"3\")",
            output: "False\nTrue\n8\n53"
          },
          {
            type: "quiz", stage: "check", kind: "ox",
            question: "파이썬에서 `True`와 `true`는 같은 값이다.",
            answer: false,
            explanation: "파이썬은 대소문자를 구분해요. 참은 반드시 대문자로 시작하는 `True`예요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "두 값이 같은지 비교하는 연산자는?",
            options: ["`=`", "`==`", "`!=`", "`=>`"],
            answer: 1,
            explanation: "`=`는 변수에 저장하는 기호이고, 같은지 비교할 때는 `==`를 써요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "`type(10 > 3)`의 결과는?",
            options: ["int", "str", "bool", "float"],
            answer: 2,
            explanation: "비교의 결과는 True나 False이고, 이 값의 자료형은 bool이에요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "print(int(\"20\") + 5)",
            answers: ["25"],
            explanation: "문자열 \"20\"을 정수 20으로 바꾼 뒤 5를 더해서 25가 돼요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "print(10 != 10)",
            answers: ["False"],
            explanation: "`!=`는 다르다는 뜻이에요. 10과 10은 같으니 거짓(False)이에요."
          },
          {
            type: "summary",
            text: "비교의 결과는 `True`나 `False`(bool)이고, `int()`, `float()`, `str()`로 자료형을 바꿀 수 있어요."
          }
        ]
      }
    ]
  },
  {
    id: 4,
    title: "조건문",
    desc: "if, else, elif",
    color: "orange",
    keyTest: {
      "type": "quiz",
      "stage": "key",
      "kind": "short",
      "question": "아래 코드의 실행 결과를 써 보세요.",
      "code": "x = 7\nif x > 10:\n    print(\"큼\")\nelif x > 5:\n    print(\"중간\")\nelse:\n    print(\"작음\")",
      "answers": [
        "중간"
      ],
      "explanation": "7은 10보다 크지 않고 5보다 커서, 처음으로 True가 되는 elif 쪽이 실행돼요. (4챕터 핵심: if, elif, else)"
    },
    lessons: [
      {
        id: "4-1",
        title: "if로 결정하기",
        steps: [
          {
            type: "intro",
            hook: "날씨 앱은 기온이 30도를 넘으면 \"폭염 주의\" 알림을 보내요. 조건에 따라 다르게 행동하는 프로그램, 이번에 만들어 봐요.",
            goal: "`if`로 조건이 참일 때만 코드를 실행하는 법을 배워요."
          },
          {
            type: "quiz", stage: "recall", kind: "mc",
            question: "`print(5 > 3)`의 실행 결과는?",
            options: ["5", "True", "False", "오류"],
            answer: 1,
            explanation: "3챕터에서 배운 대로 비교의 결과는 True나 False예요. 5는 3보다 크니까 True예요."
          },
          {
            type: "concept",
            points: [
              "`if 조건:` 아래의 코드는 조건이 **True일 때만** 실행돼요.",
              "if 줄 끝에는 반드시 콜론 `:`을 붙여요.",
              "if 안에서 실행할 코드는 **들여쓰기(빈칸 4칸)**를 해요. 들여쓰기가 \"여기까지 if 안이야\"라는 표시예요.",
              "들여쓰기를 하지 않은 줄은 if와 상관없이 항상 실행돼요.",
              "들여쓰기가 틀리면 `IndentationError`가 나요."
            ]
          },
          {
            type: "example",
            text: "기온이 30 이상이라 들여쓴 줄이 실행돼요. 마지막 줄은 들여쓰지 않아서 항상 실행돼요.",
            code: "temp = 31\nif temp >= 30:\n    print(\"폭염 주의!\")\n    print(\"물을 자주 마셔요.\")\nprint(\"날씨 안내 끝\")",
            output: "폭염 주의!\n물을 자주 마셔요.\n날씨 안내 끝"
          },
          {
            type: "quiz", stage: "check", kind: "ox",
            question: "if 줄의 끝에는 콜론(:)을 붙인다.",
            answer: true,
            explanation: "콜론은 \"이제 조건에 따라 실행할 코드가 나온다\"는 표시예요. 빠뜨리면 SyntaxError가 나요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "if 아래 코드를 들여쓰기하는 이유는?",
            options: ["보기 좋게 하려고", "if 안에 속한 코드라는 것을 알려 주려고", "실행 속도를 높이려고", "주석으로 만들려고"],
            answer: 1,
            explanation: "파이썬은 들여쓰기로 코드의 묶음을 구분해요. 꾸미기가 아니라 문법이에요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "아래 코드의 실행 결과는?",
            code: "score = 50\nif score >= 60:\n    print(\"합격\")\nprint(\"끝\")",
            options: ["합격", "끝", "합격과 끝 둘 다", "아무것도 출력 안 됨"],
            answer: 1,
            explanation: "50은 60 이상이 아니라서 들여쓴 줄은 건너뛰어요. 들여쓰지 않은 \"끝\"만 출력돼요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "19세 이상일 때만 \"성인\"을 출력하려고 해요. 빈칸에 들어갈 비교 연산자는?",
            code: "if age ___ 19:\n    print(\"성인\")",
            answers: [">="],
            explanation: "19세 이상은 19도 포함하니까 `>=`를 써요. `>`를 쓰면 19세가 빠져요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "x = 10\nif x % 2 == 0:\n    print(\"짝수\")",
            answers: ["짝수"],
            explanation: "10을 2로 나눈 나머지는 0이라서 조건이 True예요."
          },
          {
            type: "summary",
            text: "`if 조건:` 아래에 들여쓴 코드는 조건이 True일 때만 실행되고, 콜론과 들여쓰기는 꼭 지켜요."
          }
        ]
      },
      {
        id: "4-2",
        title: "else로 나머지 처리하기",
        steps: [
          {
            type: "intro",
            hook: "비밀번호를 맞게 쓰면 \"로그인 성공\", 틀리면 \"비밀번호 오류\". 모든 로그인 화면은 둘 중 하나를 보여 줘요.",
            goal: "`else`로 조건이 거짓일 때 실행할 코드를 정하는 법을 배워요."
          },
          {
            type: "quiz", stage: "recall", kind: "ox",
            question: "if 아래 들여쓴 코드는 조건이 True일 때만 실행된다.",
            answer: true,
            explanation: "4-1에서 배운 대로, 조건이 False면 들여쓴 코드는 건너뛰어요."
          },
          {
            type: "concept",
            points: [
              "`else:` 아래의 코드는 if 조건이 **False일 때** 실행돼요.",
              "else 뒤에는 조건을 쓰지 않고 콜론 `:`만 붙여요.",
              "if와 else는 둘 중 **하나만** 실행돼요. 둘 다 실행되거나 둘 다 건너뛰는 일은 없어요.",
              "else는 if와 같은 들여쓰기 위치에 써요."
            ]
          },
          {
            type: "example",
            text: "7을 2로 나눈 나머지는 1이라서 조건이 False예요. 그래서 else 쪽이 실행돼요.",
            code: "n = 7\nif n % 2 == 0:\n    print(\"짝수\")\nelse:\n    print(\"홀수\")",
            output: "홀수"
          },
          {
            type: "quiz", stage: "check", kind: "ox",
            question: "if 안의 코드와 else 안의 코드가 둘 다 실행될 수도 있다.",
            answer: false,
            explanation: "조건은 True 아니면 False라서 둘 중 정확히 하나만 실행돼요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "else를 올바르게 쓴 것은?",
            options: ["`else x < 10:`", "`else:`", "`else`", "`else();`"],
            answer: 1,
            explanation: "else는 조건 없이 콜론만 붙여요. 조건을 더 쓰고 싶다면 다음 레슨에서 배울 elif를 써요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "아래 코드의 실행 결과는?",
            code: "pw = \"1234\"\nif pw == \"0000\":\n    print(\"로그인 성공\")\nelse:\n    print(\"비밀번호 오류\")",
            options: ["로그인 성공", "비밀번호 오류", "둘 다 출력", "오류"],
            answer: 1,
            explanation: "\"1234\"와 \"0000\"은 다르니까 조건이 False예요. 그래서 else 쪽이 실행돼요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "money = 3000\nif money >= 4500:\n    print(\"햄버거\")\nelse:\n    print(\"컵라면\")",
            answers: ["컵라면"],
            explanation: "3000은 4500보다 작아서 조건이 False예요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "60점 미만이면 \"재시험\"을 출력하려고 해요. 빈칸에 들어갈 키워드는?",
            code: "if score >= 60:\n    print(\"통과\")\n___:\n    print(\"재시험\")",
            answers: ["else"],
            explanation: "조건이 False인 나머지 경우를 처리할 때 else를 써요."
          },
          {
            type: "summary",
            text: "`else:`는 if 조건이 False일 때 실행되고, if와 else 중 하나만 실행돼요."
          }
        ]
      },
      {
        id: "4-3",
        title: "elif와 여러 조건",
        steps: [
          {
            type: "intro",
            hook: "성적표의 A, B, C, D 등급은 어떻게 매길까요? 두 갈래가 아니라 여러 갈래로 나누려면 elif가 필요해요.",
            goal: "`elif`로 여러 조건을 차례로 검사하고, `and`, `or`로 조건을 합치는 법을 배워요."
          },
          {
            type: "quiz", stage: "recall", kind: "mc",
            question: "아래 코드의 실행 결과는?",
            code: "x = 4\nif x > 5:\n    print(\"크다\")\nelse:\n    print(\"작다\")",
            options: ["크다", "작다", "둘 다 출력"],
            answer: 1,
            explanation: "4는 5보다 크지 않아서 else 쪽이 실행돼요."
          },
          {
            type: "concept",
            points: [
              "`elif 조건:`은 \"앞의 조건이 아니라면, 이 조건은?\"이라는 뜻이에요. 여러 개 쓸 수 있어요.",
              "파이썬은 위에서부터 차례로 검사하고, **처음으로 True인 곳 하나만** 실행해요.",
              "그래서 조건의 순서가 중요해요. 좁은 조건(90 이상)을 넓은 조건(60 이상)보다 먼저 써요.",
              "`and`는 두 조건이 **모두** True일 때 True예요.",
              "`or`는 두 조건 중 **하나라도** True이면 True예요."
            ]
          },
          {
            type: "example",
            text: "85점은 첫 조건에서 False, 둘째 조건에서 처음으로 True가 돼요.",
            code: "score = 85\nif score >= 90:\n    print(\"A\")\nelif score >= 80:\n    print(\"B\")\nelif score >= 70:\n    print(\"C\")\nelse:\n    print(\"D\")",
            output: "B"
          },
          {
            type: "quiz", stage: "check", kind: "ox",
            question: "elif는 하나의 if 안에 여러 개 쓸 수 있다.",
            answer: true,
            explanation: "elif는 필요한 만큼 쓸 수 있어요. 그중 처음으로 True인 것 하나만 실행돼요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "`age = 20`일 때 `age >= 13 and age <= 19`의 결과는?",
            options: ["True", "False", "오류"],
            answer: 1,
            explanation: "20은 13 이상이지만 19 이하가 아니에요. and는 둘 다 True여야 해서 False예요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "95점을 넣었는데 D가 나왔어요. 왜 그럴까요?",
            code: "score = 95\nif score >= 60:\n    print(\"D\")\nelif score >= 90:\n    print(\"A\")",
            options: ["elif를 여러 번 써서", "넓은 조건을 먼저 검사해서", "들여쓰기가 틀려서"],
            answer: 1,
            explanation: "95는 첫 조건 60 이상에서 이미 True라서 아래 elif는 검사하지 않아요. 좁은 조건을 먼저 써야 해요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "temp = 15\nif temp >= 25:\n    print(\"반팔\")\nelif temp >= 10:\n    print(\"긴팔\")\nelse:\n    print(\"패딩\")",
            answers: ["긴팔"],
            explanation: "15는 25 이상이 아니고, 10 이상이라서 둘째 조건에서 처음으로 True가 돼요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "토요일이나 일요일이면 \"주말\"을 출력하려고 해요. 빈칸에 들어갈 키워드는?",
            code: "if day == \"토\" ___ day == \"일\":\n    print(\"주말\")",
            answers: ["or"],
            explanation: "둘 중 하나만 맞아도 주말이니까 `or`를 써요."
          },
          {
            type: "summary",
            text: "`if`, `elif`, `else`는 위에서부터 검사해 처음 True인 곳 하나만 실행하고, `and`는 모두, `or`는 하나라도 참일 때 참이에요."
          }
        ]
      }
    ]
  },
  {
    id: 5,
    title: "반복문",
    desc: "for, while",
    color: "pink",
    keyTest: {
      "type": "quiz",
      "stage": "key",
      "kind": "short",
      "question": "아래 코드의 실행 결과를 써 보세요.",
      "code": "total = 0\nfor i in range(1, 5):\n    total += i * 2\nprint(total)",
      "answers": [
        "20"
      ],
      "explanation": "i는 1, 2, 3, 4이고 각각 2를 곱해 더하면 2 + 4 + 6 + 8 = 20이에요. range의 끝 5는 포함하지 않아요. (5챕터 핵심: for와 range)"
    },
    lessons: [
      {
        id: "5-1",
        title: "for와 range()",
        steps: [
          {
            type: "intro",
            hook: "벌로 \"수업 시간에 떠들지 않겠습니다\"를 100번 써야 한다면? 파이썬은 두 줄이면 100번을 써 줘요.",
            goal: "`for`와 `range()`로 같은 코드를 정해진 횟수만큼 반복하는 법을 배워요."
          },
          {
            type: "quiz", stage: "recall", kind: "ox",
            question: "if, elif, else 중에서는 처음으로 조건이 True인 곳 하나만 실행된다.",
            answer: true,
            explanation: "4챕터에서 배운 대로, 위에서부터 검사하다가 처음 True를 만나면 그 코드만 실행해요."
          },
          {
            type: "concept",
            points: [
              "`for i in range(5):` 아래에 들여쓴 코드는 5번 반복돼요. if처럼 콜론과 들여쓰기가 필요해요.",
              "`range(5)`는 0, 1, 2, 3, 4를 차례로 만들어요. **0부터 시작하고 5는 포함하지 않아요.**",
              "변수 i에는 반복할 때마다 그 숫자가 차례로 들어가요.",
              "`range(시작, 끝)`은 시작부터 끝 바로 앞까지예요. `range(1, 4)`는 1, 2, 3이에요.",
              "`range(시작, 끝, 간격)`처럼 세 번째 값으로 건너뛸 간격을 정할 수 있어요."
            ]
          },
          {
            type: "example",
            text: "i에 0, 1, 2가 차례로 들어가요. 두 번째 반복은 1부터 2씩 건너뛰어요.",
            code: "for i in range(3):\n    print(i, \"번째 응원!\")\nfor i in range(1, 6, 2):\n    print(i)",
            output: "0 번째 응원!\n1 번째 응원!\n2 번째 응원!\n1\n3\n5"
          },
          {
            type: "quiz", stage: "check", kind: "ox",
            question: "`range(5)`에는 숫자 5가 포함된다.",
            answer: false,
            explanation: "range(5)는 0부터 4까지예요. 끝 숫자는 포함하지 않아요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "`range(1, 4)`가 만드는 숫자는?",
            options: ["1, 2, 3, 4", "1, 2, 3", "0, 1, 2, 3", "1, 4"],
            answer: 1,
            explanation: "시작 1은 포함하고 끝 4는 포함하지 않아요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "아래 코드에서 \"안녕\"은 몇 번 출력될까요?",
            code: "for i in range(10):\n    print(\"안녕\")",
            options: ["9번", "10번", "11번", "1번"],
            answer: 1,
            explanation: "range(10)은 0부터 9까지 10개의 숫자를 만들어서 10번 반복해요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "for i in range(3):\n    print(i, end=\" \")",
            answers: ["0 1 2"],
            explanation: "end=\" \"를 써서 줄을 바꾸지 않고 빈칸으로 이어서 0 1 2가 출력돼요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "1부터 10까지 출력하려고 해요. 빈칸에 들어갈 숫자는?",
            code: "for i in range(1, ___):\n    print(i)",
            answers: ["11"],
            explanation: "끝 숫자는 포함하지 않으니까 10까지 출력하려면 11을 써요."
          },
          {
            type: "summary",
            text: "`for i in range(n):`은 n번 반복하고, range는 0부터 시작해 끝 숫자 바로 앞에서 멈춰요."
          }
        ]
      },
      {
        id: "5-2",
        title: "while 반복",
        steps: [
          {
            type: "intro",
            hook: "로켓 발사 카운트다운처럼 \"0이 될 때까지\" 반복해야 할 때가 있어요. 몇 번 반복할지보다 언제 멈출지가 중요할 때는 while을 써요.",
            goal: "`while`로 조건이 참인 동안 반복하는 법과 무한 반복을 피하는 법을 배워요."
          },
          {
            type: "quiz", stage: "recall", kind: "mc",
            question: "`range(2, 5)`가 만드는 숫자는?",
            options: ["2, 3, 4", "2, 3, 4, 5", "2, 5", "3, 4, 5"],
            answer: 0,
            explanation: "5-1에서 배운 대로 끝 숫자 5는 포함하지 않아요."
          },
          {
            type: "concept",
            points: [
              "`while 조건:` 아래 코드는 조건이 **True인 동안** 계속 반복돼요.",
              "반복할 때마다 조건을 다시 검사하고, False가 되면 반복을 끝내요.",
              "반복 안에서 조건이 바뀌지 않으면 영원히 멈추지 않는 **무한 반복**이 돼요. 코랩에서는 정지 버튼으로 멈춰요.",
              "`count -= 1`은 `count = count - 1`, `total += 5`는 `total = total + 5`를 줄여 쓴 거예요.",
              "횟수가 정해져 있으면 for, \"~할 때까지\"처럼 횟수를 모를 때는 while이 편해요."
            ]
          },
          {
            type: "example",
            text: "count가 3, 2, 1로 줄어들다가 0이 되면 조건이 False가 되어 반복이 끝나요.",
            code: "count = 3\nwhile count > 0:\n    print(count)\n    count -= 1\nprint(\"발사!\")",
            output: "3\n2\n1\n발사!"
          },
          {
            type: "quiz", stage: "check", kind: "ox",
            question: "while의 조건이 처음부터 False라면 안의 코드는 한 번도 실행되지 않는다.",
            answer: true,
            explanation: "while은 반복하기 전에 조건부터 검사해요. 처음부터 False면 바로 건너뛰어요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "아래 코드가 멈추지 않는 이유는?",
            code: "n = 1\nwhile n < 5:\n    print(n)",
            options: ["print를 써서", "n이 바뀌지 않아 조건이 계속 True라서", "콜론이 없어서", "n이 1부터 시작해서"],
            answer: 1,
            explanation: "n이 계속 1이라서 `n < 5`가 영원히 True예요. 반복 안에 `n += 1`을 넣어야 해요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "`x += 2`와 같은 뜻의 코드는?",
            options: ["`x = 2`", "`x = x + 2`", "`x == x + 2`", "`x = 2 + 2`"],
            answer: 1,
            explanation: "`+=`는 원래 값에 더해서 다시 저장하라는 줄임말이에요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "n = 1\nwhile n < 20:\n    n = n * 2\nprint(n)",
            answers: ["32"],
            explanation: "n은 1, 2, 4, 8, 16으로 커지다가 32가 되면 20보다 작지 않아 반복이 끝나요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "total = 0\ni = 1\nwhile i <= 4:\n    total += i\n    i += 1\nprint(total)",
            answers: ["10"],
            explanation: "1 + 2 + 3 + 4를 차례로 더해서 10이에요. i가 5가 되면 반복이 끝나요."
          },
          {
            type: "summary",
            text: "`while 조건:`은 조건이 True인 동안 반복하고, 반복 안에서 조건을 바꿔야 무한 반복을 피할 수 있어요."
          }
        ]
      },
      {
        id: "5-3",
        title: "break와 continue",
        steps: [
          {
            type: "intro",
            hook: "노래 재생 목록에서 싫은 곡은 건너뛰고, 학원 갈 시간이 되면 재생을 멈추죠? 반복문에도 \"건너뛰기\"와 \"멈추기\" 버튼이 있어요.",
            goal: "`break`로 반복을 멈추고, `continue`로 이번 차례를 건너뛰는 법을 배워요."
          },
          {
            type: "quiz", stage: "recall", kind: "mc",
            question: "while 반복이 끝나는 때는?",
            options: ["조건이 True가 될 때", "조건이 False가 될 때", "10번 반복한 뒤", "print를 만날 때"],
            answer: 1,
            explanation: "5-2에서 배운 대로 while은 조건이 True인 동안 반복하고, False가 되면 끝나요."
          },
          {
            type: "concept",
            points: [
              "`break`를 만나면 반복문 전체를 **바로 끝내고** 빠져나가요.",
              "`continue`를 만나면 이번 차례의 남은 코드를 건너뛰고 **다음 차례로** 넘어가요.",
              "둘 다 보통 if와 함께 써서 \"어떤 경우에 멈출지, 건너뛸지\"를 정해요.",
              "반복문으로 합계를 구할 때는 `total = 0`으로 시작해서 반복마다 `total += 값`을 해요."
            ]
          },
          {
            type: "example",
            text: "3일 때는 건너뛰고, 6이 되면 반복을 멈춰요.",
            code: "for i in range(1, 8):\n    if i == 3:\n        continue\n    if i == 6:\n        break\n    print(i, end=\" \")",
            output: "1 2 4 5"
          },
          {
            type: "quiz", stage: "check", kind: "ox",
            question: "break를 만나면 반복문 전체가 끝난다.",
            answer: true,
            explanation: "break는 남은 반복과 상관없이 반복문을 즉시 빠져나가요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "continue에 대한 설명으로 알맞은 것은?",
            options: ["프로그램을 끝낸다", "반복문 전체를 끝낸다", "이번 차례만 건너뛰고 다음 차례로 간다", "처음부터 다시 시작한다"],
            answer: 2,
            explanation: "continue는 이번 차례의 아래 코드만 건너뛰고 반복은 계속해요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "아래 코드의 실행 결과는?",
            code: "total = 0\nfor i in range(1, 6):\n    total += i\nprint(total)",
            options: ["5", "10", "15", "21"],
            answer: 2,
            explanation: "1부터 5까지 더하면 15예요. range(1, 6)에는 6이 포함되지 않아요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "for i in range(10):\n    if i == 4:\n        break\n    print(i, end=\"\")",
            answers: ["0123"],
            explanation: "i가 4가 되는 순간 break로 반복이 끝나서 0부터 3까지만 붙어서 출력돼요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "1부터 5 중 홀수만 출력하려고 해요. 빈칸에 들어갈 키워드는?",
            code: "for i in range(1, 6):\n    if i % 2 == 0:\n        ___\n    print(i)",
            answers: ["continue"],
            explanation: "짝수일 때 continue로 print를 건너뛰면 1, 3, 5만 출력돼요. break를 쓰면 2에서 반복이 끝나 버려요."
          },
          {
            type: "summary",
            text: "`break`는 반복을 바로 끝내고, `continue`는 이번 차례만 건너뛰어요. 합계는 0에서 시작해 `+=`로 쌓아요."
          }
        ]
      }
    ]
  },
  {
    id: 6,
    title: "리스트",
    desc: "여러 값을 한 번에",
    color: "teal",
    keyTest: {
      "type": "quiz",
      "stage": "key",
      "kind": "short",
      "question": "아래 코드의 실행 결과를 써 보세요.",
      "code": "a = [4, 8, 15]\na.append(16)\nprint(a[0] + a[-1])",
      "answers": [
        "20"
      ],
      "explanation": "append로 16이 맨 뒤에 추가돼요. 0번 값 4와 마지막 값 16을 더하면 20이에요. (6챕터 핵심: 리스트 인덱스와 append)"
    },
    lessons: [
      {
        id: "6-1",
        title: "리스트 만들기",
        steps: [
          {
            type: "intro",
            hook: "반 친구 30명의 이름을 저장하려면 변수 30개가 필요할까요? 리스트를 쓰면 변수 하나에 모두 담을 수 있어요.",
            goal: "리스트를 만들고, 번호(인덱스)로 값을 꺼내고 바꾸는 법을 배워요."
          },
          {
            type: "quiz", stage: "recall", kind: "mc",
            question: "반복문 안에서 `break`를 만나면?",
            options: ["이번 차례만 건너뛴다", "반복문 전체가 끝난다", "처음부터 다시 반복한다"],
            answer: 1,
            explanation: "5챕터에서 배운 대로 break는 반복문을 바로 빠져나가요."
          },
          {
            type: "concept",
            points: [
              "리스트는 대괄호 `[ ]` 안에 값을 쉼표로 나열해서 만들어요. 예: `menu = [\"카레\", \"돈가스\"]`",
              "리스트 안의 값은 **인덱스(번호)**로 꺼내요. 문자열처럼 **0부터** 세요.",
              "`-1`은 마지막 값, `-2`는 뒤에서 두 번째 값이에요.",
              "`len(리스트)`는 값이 몇 개인지 알려 줘요.",
              "`menu[1] = \"짜장면\"`처럼 쓰면 그 자리의 값을 바꿀 수 있어요. 없는 번호를 쓰면 `IndexError`가 나요."
            ]
          },
          {
            type: "example",
            text: "이번 주 급식 메뉴 리스트예요. 1번 자리의 값을 바꿔 봤어요.",
            code: "menu = [\"카레\", \"돈가스\", \"비빔밥\"]\nprint(menu[0])\nprint(menu[-1])\nprint(len(menu))\nmenu[1] = \"짜장면\"\nprint(menu)",
            output: "카레\n비빔밥\n3\n['카레', '짜장면', '비빔밥']"
          },
          {
            type: "quiz", stage: "check", kind: "ox",
            question: "리스트의 첫 번째 값의 인덱스는 1이다.",
            answer: false,
            explanation: "인덱스는 0부터 시작해요. 첫 번째 값은 `리스트[0]`이에요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "`nums = [10, 20, 30, 40]`일 때 `nums[2]`는?",
            options: ["10", "20", "30", "40"],
            answer: 2,
            explanation: "0번이 10, 1번이 20, 2번이 30이에요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "값이 3개인 리스트 `a`에서 `a[3]`을 출력하면?",
            options: ["마지막 값", "첫 번째 값", "IndexError"],
            answer: 2,
            explanation: "값이 3개면 인덱스는 0, 1, 2까지예요. 3번 자리는 없어서 오류가 나요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "a = [5, 7, 9]\nprint(a[-1])",
            answers: ["9"],
            explanation: "-1은 마지막 값을 가리켜요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "a = [1, 2, 3]\na[0] = 100\nprint(a[0] + a[2])",
            answers: ["103"],
            explanation: "0번 값이 100으로 바뀌었고, 2번 값 3을 더하면 103이에요."
          },
          {
            type: "summary",
            text: "리스트는 `[ ]`에 여러 값을 담고, 0부터 시작하는 인덱스로 값을 꺼내거나 바꿔요."
          }
        ]
      },
      {
        id: "6-2",
        title: "리스트에 넣고 빼기",
        steps: [
          {
            type: "intro",
            hook: "할 일 목록 앱에서는 할 일을 추가하고, 끝낸 일은 지우죠. 리스트도 값을 넣고 빼면서 길이가 바뀔 수 있어요.",
            goal: "`append()`, `insert()`, `remove()`, `pop()`, `sort()`로 리스트를 바꾸는 법을 배워요."
          },
          {
            type: "quiz", stage: "recall", kind: "mc",
            question: "`a = [\"가\", \"나\", \"다\"]`일 때 `a[-1]`은?",
            options: ["가", "나", "다", "오류"],
            answer: 2,
            explanation: "6-1에서 배운 대로 -1은 마지막 값이에요."
          },
          {
            type: "concept",
            points: [
              "`리스트.append(값)`은 맨 **뒤에** 값을 추가해요.",
              "`리스트.insert(번호, 값)`은 원하는 자리에 값을 끼워 넣어요.",
              "`리스트.remove(값)`은 그 값을 찾아 지워요. 같은 값이 여러 개면 앞의 하나만 지워요.",
              "`리스트.pop()`은 마지막 값을 꺼내면서 지워요.",
              "`값 in 리스트`는 그 값이 들어 있으면 True예요. `리스트.sort()`는 작은 것부터 정렬해요."
            ]
          },
          {
            type: "example",
            text: "할 일 목록을 만들고 바꿔 봐요.",
            code: "todo = [\"숙제\"]\ntodo.append(\"운동\")\ntodo.insert(0, \"기상\")\nprint(todo)\ntodo.remove(\"숙제\")\nprint(todo)\nprint(\"운동\" in todo)",
            output: "['기상', '숙제', '운동']\n['기상', '운동']\nTrue"
          },
          {
            type: "quiz", stage: "check", kind: "ox",
            question: "`append()`는 리스트의 맨 앞에 값을 추가한다.",
            answer: false,
            explanation: "append()는 맨 뒤에 추가해요. 원하는 자리에 넣으려면 insert()를 써요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "리스트에서 \"우유\"라는 값을 찾아 지우는 코드는?",
            options: ["`a.append(\"우유\")`", "`a.remove(\"우유\")`", "`a.pop(\"우유\")`", "`a.sort(\"우유\")`"],
            answer: 1,
            explanation: "remove()는 괄호 안의 값을 찾아서 지워요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "아래 코드의 실행 결과는?",
            code: "a = [3, 1, 2]\na.sort()\nprint(a)",
            options: ["[3, 1, 2]", "[1, 2, 3]", "[3, 2, 1]"],
            answer: 1,
            explanation: "sort()는 리스트를 작은 값부터 정렬해요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "a = [1, 2]\na.append(3)\na.append(4)\nprint(len(a))",
            answers: ["4"],
            explanation: "값 2개에서 두 번 추가했으니 4개예요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "과일 리스트의 맨 뒤에 \"귤\"을 추가하려고 해요. 빈칸에 들어갈 말은?",
            code: "fruits = [\"사과\", \"배\"]\nfruits.___(\"귤\")",
            answers: ["append"],
            explanation: "맨 뒤에 추가할 때는 append()를 써요."
          },
          {
            type: "summary",
            text: "`append()`로 뒤에 넣고, `insert()`로 끼워 넣고, `remove()`와 `pop()`으로 빼요. `in`으로 들어 있는지 확인해요."
          }
        ]
      },
      {
        id: "6-3",
        title: "리스트와 반복문",
        steps: [
          {
            type: "intro",
            hook: "시험 점수가 리스트에 들어 있다면 평균은 어떻게 구할까요? 리스트와 for를 함께 쓰면 값이 몇 개든 한 번에 처리할 수 있어요.",
            goal: "for로 리스트의 값을 하나씩 꺼내고, `sum()`, `max()`, 슬라이싱을 쓰는 법을 배워요."
          },
          {
            type: "quiz", stage: "recall", kind: "mc",
            question: "리스트의 맨 뒤에 값을 추가하는 것은?",
            options: ["`insert()`", "`append()`", "`remove()`", "`pop()`"],
            answer: 1,
            explanation: "6-2에서 배운 대로 append()는 맨 뒤에 추가해요."
          },
          {
            type: "concept",
            points: [
              "`for x in 리스트:`는 리스트의 값을 앞에서부터 하나씩 x에 넣으면서 반복해요.",
              "`sum()`은 합계, `max()`는 가장 큰 값, `min()`은 가장 작은 값을 구해요.",
              "슬라이싱 `리스트[시작:끝]`은 일부분을 잘라 새 리스트로 만들어요. range처럼 **끝은 포함하지 않아요.**",
              "평균은 `sum(리스트) / len(리스트)`로 구할 수 있어요."
            ]
          },
          {
            type: "example",
            text: "점수를 하나씩 출력하고, 합계와 최고 점수를 구해요.",
            code: "scores = [80, 95, 70]\nfor s in scores:\n    print(s, \"점\")\nprint(\"합계:\", sum(scores))\nprint(\"최고:\", max(scores))\nprint(scores[0:2])",
            output: "80 점\n95 점\n70 점\n합계: 245\n최고: 95\n[80, 95]"
          },
          {
            type: "quiz", stage: "check", kind: "ox",
            question: "`for x in a:`는 리스트 a의 값을 앞에서부터 하나씩 x에 넣는다.",
            answer: true,
            explanation: "리스트의 값 개수만큼 반복하고, 매번 다음 값이 x에 들어가요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "`a = [10, 20, 30, 40, 50]`일 때 `a[1:3]`은?",
            options: ["[10, 20, 30]", "[20, 30]", "[20, 30, 40]", "[10, 20]"],
            answer: 1,
            explanation: "1번부터 3번 바로 앞(2번)까지라서 20과 30이에요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "`max([4, 9, 2])`의 결과는?",
            options: ["4", "9", "2", "15"],
            answer: 1,
            explanation: "max()는 가장 큰 값을 돌려줘요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "total = 0\nfor n in [2, 4, 6]:\n    total += n\nprint(total)",
            answers: ["12"],
            explanation: "2, 4, 6을 차례로 더해서 12예요. sum([2, 4, 6])과 같은 결과예요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "for c in [\"A\", \"B\", \"C\"]:\n    print(c, end=\"\")",
            answers: ["ABC"],
            explanation: "값을 하나씩 꺼내 줄바꿈 없이 붙여서 출력해요."
          },
          {
            type: "summary",
            text: "`for x in 리스트:`로 값을 하나씩 꺼내고, `sum()`, `max()`, `min()`과 슬라이싱 `[시작:끝]`을 쓸 수 있어요."
          }
        ]
      }
    ]
  },
  {
    id: 7,
    title: "튜플",
    desc: "바꿀 수 없는 묶음",
    color: "blue",
    keyTest: {
      "type": "quiz",
      "stage": "key",
      "kind": "mc",
      "question": "아래 코드를 실행하면 어떻게 될까요?",
      "code": "t = (1, 2, 3)\nt[0] = 10\nprint(t)",
      "options": [
        "(10, 2, 3)이 출력된다",
        "(1, 2, 3)이 출력된다",
        "TypeError가 난다"
      ],
      "answer": 2,
      "explanation": "튜플은 한 번 만들면 값을 바꿀 수 없어서 오류가 나요. (7챕터 핵심: 바꿀 수 없는 튜플)"
    },
    lessons: [
      {
        id: "7-1",
        title: "튜플 만들기",
        steps: [
          {
            type: "intro",
            hook: "내 생일이나 주민등록번호 앞자리는 실수로라도 바뀌면 안 되겠죠? 이렇게 바뀌면 안 되는 값을 묶을 때 튜플을 써요.",
            goal: "튜플을 만들고, 리스트와 무엇이 다른지 배워요."
          },
          {
            type: "quiz", stage: "recall", kind: "mc",
            question: "`a = [1, 2, 3, 4]`일 때 `a[0:2]`는?",
            options: ["[1, 2]", "[1, 2, 3]", "[0, 1, 2]"],
            answer: 0,
            explanation: "6챕터에서 배운 슬라이싱은 끝 번호를 포함하지 않아요."
          },
          {
            type: "concept",
            points: [
              "튜플은 소괄호 `( )` 안에 값을 쉼표로 나열해서 만들어요. 예: `birthday = (2009, 3, 15)`",
              "인덱스로 꺼내기, `len()`, `for` 반복은 리스트와 똑같이 할 수 있어요.",
              "하지만 튜플은 한 번 만들면 **값을 바꾸거나 추가·삭제할 수 없어요.** 바꾸려 하면 `TypeError`가 나요.",
              "생일, 좌표, 요일 이름처럼 바뀌면 안 되는 값을 안전하게 보관할 때 써요.",
              "값이 하나인 튜플은 `(5,)`처럼 쉼표를 꼭 붙여요. `(5)`는 그냥 숫자 5예요."
            ]
          },
          {
            type: "example",
            text: "값을 꺼내는 것은 되지만, 바꾸려고 하면 오류가 나요.",
            code: "birthday = (2009, 3, 15)\nprint(birthday[0])\nprint(len(birthday))\nbirthday[0] = 2010",
            output: "2009\n3\nTypeError: 'tuple' object does not support item assignment",
            error: true
          },
          {
            type: "quiz", stage: "check", kind: "ox",
            question: "튜플에 들어 있는 값은 나중에 바꿀 수 있다.",
            answer: false,
            explanation: "튜플은 바꿀 수 없는 묶음이에요. 바꾸려고 하면 TypeError가 나요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "튜플을 만드는 코드는?",
            options: ["`a = [1, 2, 3]`", "`a = (1, 2, 3)`", "`a = 123`", "`a = \"1, 2, 3\"`"],
            answer: 1,
            explanation: "소괄호는 튜플, 대괄호는 리스트예요. 따옴표로 감싸면 문자열이에요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "튜플로 저장하기에 가장 알맞은 것은?",
            options: ["장바구니에 담은 물건", "오늘의 할 일 목록", "일주일의 요일 이름", "게임 점수 기록"],
            answer: 2,
            explanation: "요일 이름은 절대 바뀌지 않으니 튜플이 알맞아요. 나머지는 계속 바뀌니까 리스트가 좋아요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "t = (\"월\", \"화\", \"수\")\nprint(t[1])",
            answers: ["화"],
            explanation: "튜플도 인덱스는 0부터 세요. 1번은 화예요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "t = (10, 20, 30, 40)\nprint(len(t))",
            answers: ["4"],
            explanation: "튜플에도 len()을 쓸 수 있어요. 값이 4개예요."
          },
          {
            type: "summary",
            text: "튜플은 `( )`로 만드는 바꿀 수 없는 묶음이고, 꺼내기와 len(), for는 리스트처럼 쓸 수 있어요."
          }
        ]
      },
      {
        id: "7-2",
        title: "튜플 풀기와 값 바꾸기",
        steps: [
          {
            type: "intro",
            hook: "컵 두 개에 담긴 우유와 주스를 서로 바꾸려면 빈 컵이 하나 더 필요하죠. 그런데 파이썬에서는 튜플 덕분에 한 줄이면 돼요.",
            goal: "튜플의 값을 여러 변수에 나눠 담는 언패킹과, 두 변수의 값을 바꾸는 법을 배워요."
          },
          {
            type: "quiz", stage: "recall", kind: "ox",
            question: "튜플은 한 번 만들면 값을 바꿀 수 없다.",
            answer: true,
            explanation: "7-1에서 배운 대로 튜플의 값을 바꾸려 하면 TypeError가 나요."
          },
          {
            type: "concept",
            points: [
              "`t = 1, 2, 3`처럼 괄호를 생략해도 튜플이 만들어져요.",
              "`x, y = (3, 7)`처럼 쓰면 튜플의 값이 순서대로 x와 y에 나눠 담겨요. 이것을 **언패킹(풀기)**이라고 해요.",
              "변수의 개수와 값의 개수가 같아야 해요. 다르면 `ValueError`가 나요.",
              "`a, b = b, a`라고 쓰면 두 변수의 값이 서로 바뀌어요. 오른쪽에서 튜플 (b, a)를 만든 뒤 풀어서 저장하기 때문이에요."
            ]
          },
          {
            type: "example",
            text: "좌표를 풀어서 담고, 두 변수의 값을 바꿔 봐요.",
            code: "point = (3, 7)\nx, y = point\nprint(\"x:\", x, \"y:\", y)\na = 1\nb = 2\na, b = b, a\nprint(a, b)",
            output: "x: 3 y: 7\n2 1"
          },
          {
            type: "quiz", stage: "check", kind: "ox",
            question: "`name, age = (\"지민\", 17)`을 실행하면 name에는 \"지민\"이 저장된다.",
            answer: true,
            explanation: "튜플의 값이 순서대로 나눠 담겨요. name에는 \"지민\", age에는 17이 들어가요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "`a, b = (1, 2, 3)`을 실행하면?",
            options: ["a에 1, b에 2가 저장된다", "a에 1, b에 3이 저장된다", "ValueError가 난다"],
            answer: 2,
            explanation: "변수는 2개인데 값은 3개라서 나눠 담을 수 없어요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "아래 코드의 실행 결과는?",
            code: "a = 5\nb = 9\na, b = b, a\nprint(a)",
            options: ["5", "9", "14", "오류"],
            answer: 1,
            explanation: "두 값이 서로 바뀌어서 a에는 9가 들어가요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "x, y, z = 10, 20, 30\nprint(y)",
            answers: ["20"],
            explanation: "괄호 없이 쓴 10, 20, 30도 튜플이에요. 순서대로 나눠 담겨서 y는 20이에요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "a와 b의 값을 서로 바꾸려고 해요. 빈칸을 채워 보세요.",
            code: "a, b = ___",
            answers: ["b, a", "b,a", "(b, a)", "(b,a)"],
            explanation: "오른쪽에 순서를 바꿔 `b, a`를 쓰면 두 값이 한 줄로 바뀌어요."
          },
          {
            type: "summary",
            text: "`x, y = 튜플`로 값을 나눠 담을 수 있고, `a, b = b, a`로 두 변수의 값을 한 줄에 바꿀 수 있어요."
          }
        ]
      },
      {
        id: "7-3",
        title: "리스트와 튜플 비교",
        steps: [
          {
            type: "intro",
            hook: "리스트와 튜플, 둘 다 여러 값을 담는데 언제 무엇을 써야 할까요? 오늘은 둘을 나란히 놓고 비교해 봐요.",
            goal: "리스트와 튜플의 차이, 튜플에서 쓸 수 있는 `count()`, `index()`, 그리고 서로 바꾸는 법을 배워요."
          },
          {
            type: "quiz", stage: "recall", kind: "mc",
            question: "`x, y = (4, 8)`을 실행한 뒤 x의 값은?",
            options: ["4", "8", "(4, 8)"],
            answer: 0,
            explanation: "7-2에서 배운 언패킹이에요. 값이 순서대로 나눠 담겨요."
          },
          {
            type: "concept",
            points: [
              "리스트 `[ ]`는 값을 바꿀 수 있고, 튜플 `( )`은 바꿀 수 없어요. 그래서 튜플에는 append(), remove() 같은 기능이 없어요.",
              "튜플에서도 `in`으로 값이 들어 있는지 확인할 수 있어요.",
              "`튜플.count(값)`은 그 값이 몇 개인지, `튜플.index(값)`은 처음 나오는 위치를 알려 줘요. 리스트에서도 쓸 수 있어요.",
              "`list(튜플)`은 리스트로, `tuple(리스트)`는 튜플로 바꿔요. 튜플을 고치고 싶으면 리스트로 바꿔서 고쳐요.",
              "자주 바뀌는 값은 리스트, 바뀌면 안 되는 값은 튜플을 써요."
            ]
          },
          {
            type: "example",
            text: "점심 메뉴 투표 결과를 세고, 리스트로 바꿔서 메뉴를 추가해요.",
            code: "votes = (\"짜장\", \"짬뽕\", \"짜장\", \"짜장\")\nprint(votes.count(\"짜장\"))\nprint(votes.index(\"짬뽕\"))\nmenu = list(votes)\nmenu.append(\"탕수육\")\nprint(menu)",
            output: "3\n1\n['짜장', '짬뽕', '짜장', '짜장', '탕수육']"
          },
          {
            type: "quiz", stage: "check", kind: "ox",
            question: "튜플에도 append()로 값을 추가할 수 있다.",
            answer: false,
            explanation: "튜플은 바꿀 수 없어서 append()가 없어요. 추가하려면 list()로 바꿔야 해요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "리스트를 튜플로 바꾸는 함수는?",
            options: ["`list()`", "`tuple()`", "`str()`", "`int()`"],
            answer: 1,
            explanation: "tuple()은 튜플로, list()는 리스트로 바꿔요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "쇼핑몰 장바구니를 만들 때 알맞은 것은?",
            options: ["리스트", "튜플"],
            answer: 0,
            explanation: "장바구니는 물건을 넣고 빼면서 계속 바뀌니까 리스트가 알맞아요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "t = (1, 2, 2, 3, 2)\nprint(t.count(2))",
            answers: ["3"],
            explanation: "2가 세 번 들어 있어요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "print(\"수\" in (\"월\", \"화\", \"수\"))",
            answers: ["True"],
            explanation: "튜플 안에 \"수\"가 들어 있어서 True예요."
          },
          {
            type: "summary",
            text: "리스트는 바꿀 수 있고 튜플은 바꿀 수 없어요. `count()`, `index()`, `in`은 둘 다 쓸 수 있고, `list()`와 `tuple()`로 서로 바꿔요."
          }
        ]
      }
    ]
  },
  {
    id: 8,
    title: "함수",
    desc: "나만의 명령 만들기",
    color: "purple",
    keyTest: {
      "type": "quiz",
      "stage": "key",
      "kind": "short",
      "question": "아래 코드의 실행 결과를 써 보세요.",
      "code": "def triple(x):\n    return x * 3\n\nprint(triple(2) + 1)",
      "answers": [
        "7"
      ],
      "explanation": "triple(2)가 6을 돌려주고, 거기에 1을 더해 7이에요. (8챕터 핵심: 매개변수와 return)"
    },
    lessons: [
      {
        id: "8-1",
        title: "def로 함수 만들기",
        steps: [
          {
            type: "intro",
            hook: "지금까지 print(), len() 같은 명령을 써 왔죠? 사실 이것들은 누군가 만든 함수예요. 이번에는 여러분이 직접 나만의 명령을 만들어 봐요.",
            goal: "`def`로 함수를 만들고, 호출해서 실행하는 법을 배워요."
          },
          {
            type: "quiz", stage: "recall", kind: "mc",
            question: "자주 바뀌는 값을 담기에 알맞은 것은?",
            options: ["리스트", "튜플"],
            answer: 0,
            explanation: "7챕터에서 배운 대로 리스트는 바꿀 수 있고, 튜플은 바꿀 수 없어요."
          },
          {
            type: "concept",
            points: [
              "함수는 여러 줄의 코드를 하나로 묶고 이름을 붙인 거예요.",
              "`def 함수이름():`으로 만들고, 안에서 실행할 코드는 들여쓰기해요.",
              "def로 만들기만 하면 실행되지 않아요. `함수이름()`처럼 **호출**해야 실행돼요.",
              "한 번 만든 함수는 여러 번 호출할 수 있어서 같은 코드를 반복해서 쓰지 않아도 돼요.",
              "print(), len(), input()처럼 파이썬이 미리 만들어 둔 함수를 **내장 함수**라고 해요."
            ]
          },
          {
            type: "example",
            text: "함수를 한 번 만들고 두 번 호출했어요. 두 줄짜리 응원이 두 번 출력돼요.",
            code: "def cheer():\n    print(\"할 수 있다!\")\n    print(\"파이팅!\")\n\ncheer()\ncheer()",
            output: "할 수 있다!\n파이팅!\n할 수 있다!\n파이팅!"
          },
          {
            type: "quiz", stage: "check", kind: "ox",
            question: "def로 함수를 만들면 그 자리에서 바로 실행된다.",
            answer: false,
            explanation: "def는 함수를 만들어 두기만 해요. 호출해야 실행돼요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "`def hello():`로 만든 함수를 실행하는 코드는?",
            options: ["`def hello`", "`hello`", "`hello()`", "`print(def)`"],
            answer: 2,
            explanation: "함수 이름 뒤에 괄호를 붙여야 호출돼요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "함수를 만들어 쓰는 가장 큰 이유는?",
            options: ["코드를 길게 만들려고", "같은 코드를 여러 번 다시 쓰지 않으려고", "오류를 일부러 내려고", "실행을 막으려고"],
            answer: 1,
            explanation: "한 번 만들어 두면 이름만 불러서 몇 번이고 다시 쓸 수 있어요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "def star():\n    print(\"*\", end=\"\")\n\nstar()\nstar()\nstar()",
            answers: ["***"],
            explanation: "함수를 세 번 호출했고, end=\"\"라서 별이 한 줄에 붙어서 출력돼요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "인사하는 함수를 만들려고 해요. 빈칸에 들어갈 키워드는?",
            code: "___ greet():\n    print(\"안녕하세요\")",
            answers: ["def"],
            explanation: "함수를 만들 때는 define(정의하다)의 줄임말인 def를 써요."
          },
          {
            type: "summary",
            text: "`def 이름():`으로 함수를 만들고, `이름()`으로 호출해야 실행돼요. 한 번 만들면 여러 번 쓸 수 있어요."
          }
        ]
      },
      {
        id: "8-2",
        title: "매개변수로 값 넘기기",
        steps: [
          {
            type: "intro",
            hook: "자판기는 누른 버튼에 따라 다른 음료를 줘요. 함수도 값을 넘겨주면 그 값에 따라 다르게 동작하게 만들 수 있어요.",
            goal: "매개변수로 함수에 값을 넘기는 법을 배워요."
          },
          {
            type: "quiz", stage: "recall", kind: "ox",
            question: "def로 만든 함수는 호출해야 실행된다.",
            answer: true,
            explanation: "8-1에서 배운 대로 `함수이름()`으로 호출해야 안의 코드가 실행돼요."
          },
          {
            type: "concept",
            points: [
              "`def greet(name):`처럼 괄호 안에 쓴 변수를 **매개변수**라고 해요. 함수가 받을 값의 이름이에요.",
              "호출할 때 `greet(\"수아\")`처럼 괄호 안에 넣는 값을 **인자**라고 해요. 인자가 매개변수에 저장돼요.",
              "매개변수가 여러 개면 쉼표로 나누고, 인자는 **순서대로** 들어가요.",
              "매개변수와 인자의 개수가 다르면 `TypeError`가 나요.",
              "`def hi(name=\"친구\"):`처럼 기본값을 정하면 인자를 안 넣었을 때 기본값을 써요."
            ]
          },
          {
            type: "example",
            text: "같은 함수에 다른 인자를 넣으니 다른 인사가 나와요.",
            code: "def greet(name, grade):\n    print(grade, \"학년\", name, \"님 안녕!\")\n\ngreet(\"수아\", 1)\ngreet(\"도윤\", 2)",
            output: "1 학년 수아 님 안녕!\n2 학년 도윤 님 안녕!"
          },
          {
            type: "quiz", stage: "check", kind: "ox",
            question: "매개변수는 여러 개 만들 수 있다.",
            answer: true,
            explanation: "쉼표로 나누면 여러 개를 만들 수 있고, 인자는 순서대로 들어가요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "아래 코드의 실행 결과는?",
            code: "def add(a, b):\n    print(a + b)\n\nadd(3, 4)",
            options: ["34", "7", "a + b", "오류"],
            answer: 1,
            explanation: "a에 3, b에 4가 들어가서 3 + 4를 계산한 7이 출력돼요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "`def square(x):`로 만든 함수를 `square()`처럼 인자 없이 호출하면?",
            options: ["x에 0이 들어간다", "TypeError가 난다", "아무 일도 일어나지 않는다"],
            answer: 1,
            explanation: "매개변수 x에 넣을 값이 없어서 오류가 나요. 기본값을 정해 두면 피할 수 있어요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "def repeat(word, n):\n    print(word * n)\n\nrepeat(\"야호\", 2)",
            answers: ["야호야호"],
            explanation: "word에 \"야호\", n에 2가 들어가요. 문자열에 2를 곱하면 두 번 반복돼요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "def hi(name=\"친구\"):\n    print(\"안녕,\", name)\n\nhi()",
            answers: ["안녕, 친구"],
            explanation: "인자를 넣지 않아서 기본값 \"친구\"가 쓰였어요."
          },
          {
            type: "summary",
            text: "매개변수는 함수가 받는 값의 이름이고, 호출할 때 넣는 인자가 순서대로 들어가요. 기본값도 정할 수 있어요."
          }
        ]
      },
      {
        id: "8-3",
        title: "return으로 결과 돌려받기",
        steps: [
          {
            type: "intro",
            hook: "계산기는 결과를 보여 주기만 하지만, 그 결과로 다음 계산을 이어 할 수도 있죠. 함수도 결과를 돌려받아야 다시 쓸 수 있어요.",
            goal: "`return`으로 함수의 결과를 돌려받아 변수에 저장하고 계산에 쓰는 법을 배워요."
          },
          {
            type: "quiz", stage: "recall", kind: "mc",
            question: "아래 코드의 실행 결과는?",
            code: "def add(a, b):\n    print(a + b)\n\nadd(2, 5)",
            options: ["25", "7", "2 5"],
            answer: 1,
            explanation: "8-2에서 배운 대로 인자 2와 5가 a와 b에 들어가요."
          },
          {
            type: "concept",
            points: [
              "`return 값`은 함수의 결과를 호출한 곳으로 **돌려줘요**.",
              "돌려받은 값은 `result = avg(80, 90)`처럼 변수에 저장하거나 바로 계산에 쓸 수 있어요.",
              "print()는 화면에 보여 줄 뿐이고, return은 값을 넘겨줘요. 둘은 다른 일이에요.",
              "return을 만나면 함수는 그 자리에서 끝나요. 그 아래 코드는 실행되지 않아요.",
              "`return a, b`처럼 쓰면 여러 값을 튜플로 돌려줘요. 7챕터의 언패킹으로 나눠 받을 수 있어요."
            ]
          },
          {
            type: "example",
            text: "평균을 돌려받아서 저장하고, 계산에도 써요.",
            code: "def avg(a, b):\n    return (a + b) / 2\n\nresult = avg(80, 90)\nprint(result)\nprint(avg(70, 100) + 5)",
            output: "85.0\n90.0"
          },
          {
            type: "quiz", stage: "check", kind: "ox",
            question: "함수 안에서 print()를 쓰는 것과 return을 쓰는 것은 같은 일이다.",
            answer: false,
            explanation: "print()는 화면에 보여 주기만 하고, return은 값을 돌려줘서 변수에 저장하거나 계산에 쓸 수 있게 해요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "아래 코드의 실행 결과는?",
            code: "def double(x):\n    return x * 2\n\nprint(double(4) + 1)",
            options: ["8", "9", "41", "오류"],
            answer: 1,
            explanation: "double(4)가 8을 돌려주고, 거기에 1을 더해서 9예요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "함수 안에서 return 아래에 쓴 코드는?",
            options: ["항상 실행된다", "실행되지 않는다", "두 번 실행된다"],
            answer: 1,
            explanation: "return을 만나면 함수가 바로 끝나서 아래 코드는 실행되지 않아요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드의 실행 결과를 써 보세요.",
            code: "def area(w, h):\n    return w * h\n\nprint(area(3, 5))",
            answers: ["15"],
            explanation: "가로 3, 세로 5인 직사각형의 넓이 15를 돌려줘요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "짝수인지 알려 주는 함수를 만들려고 해요. 빈칸에 들어갈 키워드는?",
            code: "def is_even(n):\n    ___ n % 2 == 0",
            answers: ["return"],
            explanation: "비교 결과 True나 False를 돌려줘야 하니까 return을 써요."
          },
          {
            type: "summary",
            text: "`return`은 함수의 결과를 돌려주고 함수를 끝내요. 돌려받은 값은 저장하거나 계산에 다시 쓸 수 있어요."
          }
        ]
      }
    ]
  },
  {
    id: 9,
    title: "turtle",
    desc: "코드로 그림 그리기",
    color: "orange",
    lessons: [
      {
        id: "9-1",
        title: "거북이와 첫 그림",
        steps: [
          {
            type: "intro",
            hook: "펜을 든 거북이가 내 명령대로 움직이며 그림을 그린다면? turtle을 쓰면 코드가 바로 그림이 돼요.",
            goal: "turtle을 불러와 거북이를 움직이는 법과, 코랩에서 turtle을 실행하는 법을 배워요."
          },
          {
            type: "quiz", stage: "recall", kind: "mc",
            question: "함수의 결과를 돌려주는 키워드는?",
            options: ["`def`", "`print`", "`return`", "`break`"],
            answer: 2,
            explanation: "8챕터에서 배운 대로 return은 결과를 돌려주고 함수를 끝내요."
          },
          {
            type: "concept",
            points: [
              "turtle은 거북이가 펜을 들고 움직이며 선을 그리는 **모듈**(미리 만들어 둔 기능 묶음)이에요.",
              "`import turtle`로 불러온 뒤 `turtle.forward(100)`처럼 써요.",
              "`forward(거리)`는 앞으로, `backward(거리)`는 뒤로 가요. `right(각도)`와 `left(각도)`는 제자리에서 돌아요.",
              "마지막에 `turtle.done()`을 쓰면 그림 창이 바로 닫히지 않아요.",
              "**코랩에서는 기본 turtle이 그림 창을 띄우지 못해요.** 코랩에서는 첫 줄을 `!pip install ColabTurtlePlus`, 다음 줄을 `import ColabTurtlePlus.Turtle as turtle`로 바꾸고 `turtle.clearscreen()`을 한 번 써 주면 나머지 코드는 그대로 돌아가요.",
              "컴퓨터에 파이썬을 설치했다면(맨 아래 설치 안내) IDLE에서 기본 turtle 코드를 그대로 실행할 수 있어요."
            ]
          },
          {
            type: "example",
            text: "앞으로 100만큼 가고, 왼쪽으로 90도 돈 다음, 다시 100만큼 가요. \"코랩에서 직접 해 보기\"를 누르면 코랩용 코드가 복사돼요.",
            code: "import turtle\n\nturtle.forward(100)\nturtle.left(90)\nturtle.forward(100)\nturtle.done()",
            colab: "!pip install ColabTurtlePlus\nimport ColabTurtlePlus.Turtle as turtle\nturtle.clearscreen()\n\nturtle.forward(100)\nturtle.left(90)\nturtle.forward(100)\nturtle.done()",
            output: "(그림) 오른쪽으로 선을 그은 뒤, 왼쪽으로 돌아 위쪽으로 선을 그어요. ㄴ자를 뒤집은 모양이에요."
          },
          {
            type: "quiz", stage: "check", kind: "ox",
            question: "코랩에서 `import turtle` 코드를 그대로 실행하면 그림 창이 뜬다.",
            answer: false,
            explanation: "코랩은 웹 브라우저에서 돌아가서 기본 turtle의 그림 창을 띄울 수 없어요. ColabTurtlePlus를 설치해서 써요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "거북이를 앞으로 움직이는 명령은?",
            options: ["`turtle.left()`", "`turtle.forward()`", "`turtle.right()`", "`turtle.done()`"],
            answer: 1,
            explanation: "forward는 앞으로, left와 right는 방향을 돌리는 명령이에요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "turtle을 쓰기 전에 맨 위에 꼭 써야 하는 줄은?",
            options: ["`def turtle():`", "`import turtle`", "`print(turtle)`", "`turtle = []`"],
            answer: 1,
            explanation: "import로 turtle 모듈을 불러와야 그 안의 명령을 쓸 수 있어요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "거북이를 오른쪽으로 90도 돌리려고 해요. 빈칸에 들어갈 명령은?",
            code: "turtle.___(90)",
            answers: ["right"],
            explanation: "오른쪽으로 돌 때는 right, 왼쪽으로 돌 때는 left를 써요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "아래 코드를 실행하면 거북이가 움직인 거리는 모두 얼마일까요? 숫자만 써 보세요.",
            code: "turtle.forward(50)\nturtle.right(90)\nturtle.forward(50)",
            answers: ["100"],
            explanation: "right(90)은 제자리에서 도는 것이라 거리는 늘지 않아요. 50 + 50 = 100이에요."
          },
          {
            type: "summary",
            text: "`import turtle` 후 `forward()`, `right()`, `left()`로 거북이를 움직여 그려요. 코랩에서는 ColabTurtlePlus를 설치해 써요."
          }
        ]
      },
      {
        id: "9-2",
        title: "반복문으로 도형 그리기",
        steps: [
          {
            type: "intro",
            hook: "정사각형을 그리려면 \"앞으로 가고 90도 돌기\"를 4번 해야 해요. 똑같은 일을 반복한다? 5챕터의 for가 출동할 차례예요.",
            goal: "for로 정다각형을 그리고, 원과 색깔을 넣는 법을 배워요."
          },
          {
            type: "quiz", stage: "recall", kind: "ox",
            question: "코랩에서 turtle을 쓰려면 ColabTurtlePlus 같은 대안이 필요하다.",
            answer: true,
            explanation: "9-1에서 배운 대로 코랩은 기본 turtle 창을 띄우지 못해요."
          },
          {
            type: "concept",
            points: [
              "정사각형은 `forward()`와 `right(90)`을 4번 반복하면 돼요. `for i in range(4):`로 줄여 써요.",
              "정n각형을 그리려면 n번 반복하고, 한 번에 `360 / n`도씩 돌아요. 정삼각형은 120도, 정육각형은 60도예요.",
              "`turtle.circle(반지름)`은 원을 그려요.",
              "`turtle.color(\"red\")`로 펜 색을, `turtle.pensize(5)`로 선 굵기를 바꿔요.",
              "`turtle.penup()`은 펜을 들어 선 없이 이동하고, `turtle.pendown()`은 다시 펜을 내려요."
            ]
          },
          {
            type: "example",
            text: "for로 파란 정사각형을 그린 뒤, 빨간 원을 그려요.",
            code: "import turtle\n\nturtle.color(\"blue\")\nfor i in range(4):\n    turtle.forward(100)\n    turtle.right(90)\n\nturtle.color(\"red\")\nturtle.circle(50)\nturtle.done()",
            colab: "!pip install ColabTurtlePlus\nimport ColabTurtlePlus.Turtle as turtle\nturtle.clearscreen()\n\nturtle.color(\"blue\")\nfor i in range(4):\n    turtle.forward(100)\n    turtle.right(90)\n\nturtle.color(\"red\")\nturtle.circle(50)\nturtle.done()",
            output: "(그림) 한 변이 100인 파란 정사각형과, 반지름이 50인 빨간 원이 그려져요."
          },
          {
            type: "quiz", stage: "check", kind: "ox",
            question: "정삼각형을 그릴 때 거북이는 한 번에 120도씩 돈다.",
            answer: true,
            explanation: "360 ÷ 3 = 120이에요. 한 바퀴(360도)를 3번에 나눠서 돌아요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "정오각형을 그릴 때 한 번에 돌아야 하는 각도는?",
            options: ["60도", "72도", "90도", "108도"],
            answer: 1,
            explanation: "360 ÷ 5 = 72예요. 108도는 정오각형의 안쪽 각이라서 헷갈리기 쉬워요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "`turtle.circle(30)`에서 30이 뜻하는 것은?",
            options: ["원의 반지름", "원의 개수", "도는 각도", "선의 굵기"],
            answer: 0,
            explanation: "circle()의 괄호 안 숫자는 원의 반지름이에요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "정육각형을 그리려고 해요. 빈칸에 들어갈 숫자는?",
            code: "for i in range(___):\n    turtle.forward(80)\n    turtle.right(60)",
            answers: ["6"],
            explanation: "변이 6개니까 6번 반복해요. 60 × 6 = 360도로 한 바퀴가 돼요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "정팔각형을 그리려고 해요. 빈칸에 들어갈 각도는?",
            code: "for i in range(8):\n    turtle.forward(50)\n    turtle.right(___)",
            answers: ["45"],
            explanation: "360 ÷ 8 = 45예요."
          },
          {
            type: "summary",
            text: "정n각형은 `for`로 n번 반복하며 `360 / n`도씩 돌아요. `circle()`, `color()`, `penup()`으로 그림을 꾸밀 수 있어요."
          }
        ]
      },
      {
        id: "9-3",
        title: "함수로 나만의 작품",
        steps: [
          {
            type: "intro",
            hook: "지금까지 배운 변수, 반복문, 함수를 모두 합치면 꽃 같은 무늬도 몇 줄로 그릴 수 있어요. 마지막 레슨에서 나만의 작품을 만들어 봐요.",
            goal: "도형 그리는 코드를 함수로 만들고, 반복해서 불러 무늬를 그리는 법을 배워요."
          },
          {
            type: "quiz", stage: "recall", kind: "mc",
            question: "정육각형을 그릴 때 한 번에 도는 각도는?",
            options: ["45도", "60도", "72도", "120도"],
            answer: 1,
            explanation: "9-2에서 배운 대로 360 ÷ 6 = 60도예요."
          },
          {
            type: "concept",
            points: [
              "도형 그리는 코드를 `def polygon(n, size):`처럼 함수로 만들면, 숫자만 바꿔서 어떤 정다각형이든 그릴 수 있어요.",
              "함수 안에서 매개변수 n으로 각도 `360 / n`을 계산해요.",
              "함수를 for 안에서 여러 번 부르고, 부를 때마다 조금씩 돌면 빙글 도는 무늬가 만들어져요.",
              "`turtle.speed(0)`을 쓰면 가장 빠르게 그려요.",
              "1챕터의 print()부터 함수까지, 지금까지 배운 것을 모두 쓰는 셈이에요!"
            ]
          },
          {
            type: "example",
            text: "정사각형을 10도씩 돌려 가며 36번 그리면 꽃 모양 무늬가 돼요.",
            code: "import turtle\n\ndef polygon(n, size):\n    for i in range(n):\n        turtle.forward(size)\n        turtle.left(360 / n)\n\nturtle.speed(0)\nturtle.color(\"purple\")\nfor i in range(36):\n    polygon(4, 100)\n    turtle.right(10)\nturtle.done()",
            colab: "!pip install ColabTurtlePlus\nimport ColabTurtlePlus.Turtle as turtle\nturtle.clearscreen()\n\ndef polygon(n, size):\n    for i in range(n):\n        turtle.forward(size)\n        turtle.left(360 / n)\n\nturtle.speed(13)\nturtle.color(\"purple\")\nfor i in range(36):\n    polygon(4, 100)\n    turtle.right(10)\nturtle.done()",
            output: "(그림) 보라색 정사각형 36개가 10도씩 돌아가며 겹쳐져 꽃 모양 무늬가 돼요."
          },
          {
            type: "quiz", stage: "check", kind: "ox",
            question: "polygon(n, size) 함수 하나로 삼각형, 사각형, 육각형을 모두 그릴 수 있다.",
            answer: true,
            explanation: "n에 3, 4, 6을 넣으면 각도 `360 / n`이 저절로 계산되어 원하는 도형이 그려져요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "`polygon(5, 50)`을 호출하면 무엇이 그려질까요?",
            options: ["한 변이 5인 정오십각형", "한 변이 50인 정오각형", "반지름 50인 원", "오각형 50개"],
            answer: 1,
            explanation: "첫 번째 인자 5는 n(변의 개수), 두 번째 인자 50은 size(한 변의 길이)에 들어가요."
          },
          {
            type: "quiz", stage: "check", kind: "mc",
            question: "`turtle.penup()`의 역할은?",
            options: ["선을 굵게 한다", "선을 그리지 않고 이동하게 한다", "그림을 지운다", "거북이를 숨긴다"],
            answer: 1,
            explanation: "펜을 들어 올린 상태라서 움직여도 선이 그려지지 않아요. 다른 위치에 새 도형을 그릴 때 써요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "어떤 정다각형이든 그리는 함수를 완성해요. 빈칸에 들어갈 매개변수 이름은?",
            code: "def polygon(n, size):\n    for i in range(n):\n        turtle.forward(size)\n        turtle.left(360 / ___)",
            answers: ["n"],
            explanation: "변의 개수 n으로 360을 나눠야 도형마다 알맞은 각도가 나와요."
          },
          {
            type: "quiz", stage: "apply", kind: "short",
            question: "예제처럼 정사각형을 그리고 10도 도는 것을 반복해 한 바퀴(360도)를 채우려면 몇 번 반복해야 할까요?",
            code: "for i in range(___):\n    polygon(4, 100)\n    turtle.right(10)",
            answers: ["36"],
            explanation: "10도씩 36번 돌면 10 × 36 = 360도로 한 바퀴가 돼요."
          },
          {
            type: "summary",
            text: "함수와 반복문을 합치면 짧은 코드로 멋진 그림을 그릴 수 있어요. 9챕터까지 모두 마친 여러분, 이제 파이썬의 기초를 다 배웠어요!"
          }
        ]
      }
    ]
  }
];
