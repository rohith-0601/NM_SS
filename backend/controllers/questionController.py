import gmpy2
import sys
import time
from sympy import isprime, primerange, nextprime
from gmpy2 import mpz, next_prime, is_prime

sys.set_int_max_str_digits(20000)

# -------- Q1: Kaprekar-like numbers --------
def kaprekar_number(n: int) -> int:
    num = 0
    for i in range(1, n + 1):
        num = num * (10 ** len(str(i))) + i
    for i in range(n - 1, 0, -1):
        num = num * (10 ** len(str(i))) + i
    return num

def q1_stream(start=1000, end=3000):
    start_time = time.time()
    for n in range(start, end + 1):
        candidate = kaprekar_number(n)
        elapsed = round(time.time() - start_time, 2)

        # send progress first
        yield f"data: {{\"current_n\": {n}, \"runtime_seconds\": {elapsed}}}\n\n"
        time.sleep(0)  # force flush to client

        # check if prime
        if gmpy2.is_prime(candidate):
            elapsed = round(time.time() - start_time, 2)
            yield f"data: {{\"found\": true, \"n\": {n}, \"kaprekar_number\": \"{candidate}\", \"runtime_seconds\": {elapsed}}}\n\n"
            return

    # if none found
    elapsed = round(time.time() - start_time, 2)
    yield f"data: {{\"found\": false, \"runtime_seconds\": {elapsed}}}\n\n"

# -------- Q2: Repunit primes --------
def repunit(n):
    return int("1" * n)

def q2(start=2, end=1040):
    start_time = time.time()
    repunit_primes = []
    for n in primerange(start, end + 1):
        Rn = repunit(n)
        if isprime(Rn):
            repunit_primes.append({"n": n, "repunit": str(Rn)})
    elapsed = round(time.time() - start_time, 2)
    return {"repunit_primes": repunit_primes, "runtime_seconds": elapsed}

# -------- Q3: Mersenne primes --------
LAST_Q3 = None

def lucas_lehmer(p):
    if p == 2:
        return True
    M = gmpy2.mpz(2)**p - 1
    s = gmpy2.mpz(4)
    for _ in range(p - 2):
        s = (s * s - 2) % M
    return s == 0

def q3(start=2201, end=2300):
    global LAST_Q3
    start_time = time.time()
    mersenne_primes = []
    for p in range(start, end):
        if gmpy2.is_prime(p) and lucas_lehmer(p):
            M = gmpy2.mpz(2)**p - 1
            mersenne_primes.append({"p": p, "mersenne_number": str(M)})
    elapsed = round(time.time() - start_time, 2)
    result = {"mersenne_primes": mersenne_primes, "runtime_seconds": elapsed}
    LAST_Q3 = result
    return result

# -------- Q4: Brocard's conjecture using Q3 --------
from flask import request
import time
from gmpy2 import mpz, next_prime

# Hardcode Q3 outputs as defaults
P1_DEFAULT = mpz("1475979915214180235084898622737381736312066145333169775147771216478570297878078949377407337049389289382748507531496480477281264838760259191814463365330269540496961201113430156902396093989090226259326935025281409614983499388222831448598601834318536230923772641390209490231836446899608210795482963763094236630945410832793769905399982457186322944729636418890623372171723742105636440368218459649632948538696905872650486914434637457507280441823676813517852099348660847172579408422316678097670224011990280170474894487426924742108823536808485072502240519452587542875349976558572670229633962575212637477897785501552646522609988869914013540483809865681250419497686697771007")

P2_DEFAULT = mpz("446087557183758429571151706402101809886208632412859901111991219963404685792820473369112545269003989026153245931124316702395758705693679364790903497461147071065254193353938124978226307947312410798874869040070279328428810311754844108094878252494866760969586998128982645877596028979171536962503068429617331702184750324583009171832104916050157628886606372145501702225925125224076829605427173573964812995250569412480720738476855293681666712844831190877620606786663862190240118570736831901886479225810414714078935386562497968178729127629594924411960961386713946279899275006954917139758796061223803393537381034666494402951052059047968693255388647930440925104186817009640171764133172418132836351")


def q4():
    start_time = time.time()
    try:
        M1_input = request.args.get("startP")
        M2_input = request.args.get("endP")

        if M1_input and M2_input:
            M1 = mpz(M1_input)
            M2 = mpz(M2_input)
        elif "LAST_Q3" in globals() and LAST_Q3 and LAST_Q3.get("mersenne_primes") and len(LAST_Q3["mersenne_primes"]) >= 2:
            # Use results from Q3 if available
            mersennes = LAST_Q3["mersenne_primes"]
            M1 = mpz(mersennes[0]["mersenne_number"])
            M2 = mpz(mersennes[1]["mersenne_number"])
        else:
            # Fallback to Q3’s known defaults
            M1 = P1_DEFAULT
            M2 = P2_DEFAULT
    except Exception:
        M1 = P1_DEFAULT
        M2 = P2_DEFAULT

    low = M1**2
    high = M2**2
    primes = []
    candidate = next_prime(low)

    while candidate < high and len(primes) < 4:
        primes.append(candidate)
        candidate = next_prime(candidate)

    elapsed = round(time.time() - start_time, 2)
    return {
        "p1": str(M1),
        "p2": str(M2),
        "primes": [str(p) for p in primes],
        "runtime_seconds": elapsed,
    }

# -------- Q5: Palindromic prime ≥ 50 digits --------
def generate_palindrome(length):
    half = (length + 1) // 2
    start = 10 ** (half - 1)
    end = 10 ** half
    for i in range(start, end):
        s = str(i)
        pal = s + s[-2::-1]
        yield mpz(pal)

def q5(min_digits=50):
    start_time = time.time()
    length = min_digits if min_digits % 2 == 1 else min_digits + 1
    while True:
        for pal in generate_palindrome(length):
            if is_prime(pal):
                elapsed = round(time.time() - start_time, 2)
                return {"palindromic_prime": str(pal), "digits": len(str(pal)), "runtime_seconds": elapsed}
        length += 2

# -------- Q6: Perfect numbers from Mersenne primes --------
def q6():
    start_time = time.time()
    p_values_str = request.args.get("p_values", None)
    mersennes = []
    if p_values_str:
        try:
            p_list = [int(p.strip()) for p in p_values_str.split(",")]
            for p in p_list:
                M_p = mpz(2)**p - 1
                mersennes.append({"p": p, "mersenne_number": str(M_p)})
        except ValueError:
            if LAST_Q3 and LAST_Q3.get("mersenne_primes"):
                mersennes = LAST_Q3["mersenne_primes"]
            else:
                mersennes = [{"p": 2, "mersenne_number": str(mpz(2)**2 - 1)}, {"p": 3, "mersenne_number": str(mpz(2)**3 - 1)}]
    else:
        if LAST_Q3 and LAST_Q3.get("mersenne_primes"):
            mersennes = LAST_Q3["mersenne_primes"]
        else:
            mersennes = [{"p": 2, "mersenne_number": str(mpz(2)**2 - 1)}, {"p": 3, "mersenne_number": str(mpz(2)**3 - 1)}]

    perfect_numbers = []
    for item in mersennes:
        p = item["p"]
        M_p = mpz(item["mersenne_number"])
        N = (1 << (p - 1)) * M_p
        perfect_numbers.append({"p": p, "perfect_number": str(N)})
    elapsed = round(time.time() - start_time, 2)
    return {"perfect_numbers": perfect_numbers, "runtime_seconds": elapsed}

# -------- Q7: Goldbach Conjecture --------
def q7(N1=None, N2=None):
    start_time = time.time()

    def goldbach_pair(N: int):
        assert N % 2 == 0 and N > 2
        p = 2
        while p <= N // 2:
            q = N - p
            if isprime(p) and isprime(q):
                return p, q
            p = nextprime(p)
        return None

    if N1 is None:
        N1 = 10 ** 49 + 12
    else:
        N1 = int(N1)
    if N2 is None:
        N2 = 10 ** 50 + 88
    else:
        N2 = int(N2)

    pair1 = goldbach_pair(N1)
    pair2 = goldbach_pair(N2)
    elapsed = round(time.time() - start_time, 2)
    return {
        "numbers": [str(N1), str(N2)],
        "pairs": [
            [str(pair1[0]) if pair1 else None, str(pair1[1]) if pair1 else None],
            [str(pair2[0]) if pair2 else None, str(pair2[1]) if pair2 else None]
        ],
        "runtime_seconds": elapsed
    }
