const lottoBtn = document.getElementById('lotto-btn');
const lottoNumbersContainer = document.getElementById('lotto-numbers');

lottoBtn.addEventListener('click', generateLottoNumbers);

function generateLottoNumbers() {
    lottoNumbersContainer.innerHTML = ''; // 이전 번호 삭제

    for (let i = 0; i < 5; i++) {
        const numbers = new Set();
        while (numbers.size < 6) {
            const randomNumber = Math.floor(Math.random() * 45) + 1;
            numbers.add(randomNumber);
        }

        const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);
        const lottoRow = document.createElement('div');
        lottoRow.classList.add('lotto-row');

        sortedNumbers.forEach(number => {
            const ball = document.createElement('div');
            ball.classList.add('lotto-ball');
            ball.textContent = number;

            // 번호 범위에 따라 색상 클래스 추가
            if (number <= 10) {
                ball.classList.add('color-1');
            } else if (number <= 20) {
                ball.classList.add('color-2');
            } else if (number <= 30) {
                ball.classList.add('color-3');
            } else if (number <= 40) {
                ball.classList.add('color-4');
            } else {
                ball.classList.add('color-5');
            }

            lottoRow.appendChild(ball);
        });

        lottoNumbersContainer.appendChild(lottoRow);
    }
}
