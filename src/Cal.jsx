import React from 'react';

function Cal(props) {
  const s1 = props.score[0];
  const s2 = props.score[1];
  const s3 = props.score[2];
  // 배열에 있는 수들을 하나씩 뽑아냄

  const total = s1 + s2 + s3;
  const average = total / 3;
  // 다 더하고 나눔

  return (
    <>
      <h2>성적표</h2>
      <p>국어 : {s1}점</p>
      <p>수학 : {s2}점</p>
      <p>영어 : {s3}점</p>
      <hr />
      <p>
        <strong>총점 : {total}점</strong>
      </p>
      <p>
        <strong>평균 : {average}점</strong>
      </p>
    </>
  );
}

export default Cal;
