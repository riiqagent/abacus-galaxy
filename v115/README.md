# 고양이를 부탁해 v1.15 테스트
기존 v1.13 배포본 대신 독립 URL에서 v1.14 테스트본을 이어 만든 프로토타입을 검증한다. 기존과 독립적인 저장 키를 사용하여 테스트 기록은 기존 기록을 변경하지 않는다.
- 도원: 4컷 오프닝 및 메인 허브, 주산 5~10 정답마다 바둑 보너스. 전투 정지, 패스 가능, 첫 시도 50/100 코인, 재시도 30 코인. 48개 5×5 두 수 잡기 문제를 합법수·상대 응수로 검증. 적정 난이도는 실제 플레이로 조정한다.
- 주원: 돈 벌기, 놀이, 상점, 산책.
- 소리: 온라인에서 실제 고양이 녹음 Meow.ogg (Dan Crosby, https://commons.wikimedia.org/wiki/File:Meow.ogg, CC BY-SA 3.0 https://creativecommons.org/licenses/by-sa/3.0/ ) 재생속도만 고양이별로 조정. 오프라인/재생 실패 및 골골송/먹기에는 합성음 사용. 실제 기기 소리 확인 필요.
- 테스트: node test-flow.cjs; node test-rescue.cjs; node test-bonus.cjs. 브라우저 런타임은 환경에 설치되지 않아 실기 UI 확인 필요.
