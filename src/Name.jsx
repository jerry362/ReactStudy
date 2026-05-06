import React from 'react';

function Name(props) {
  return (
    <>
      <p>이름 : {props.name}</p>
      <p>나이 : {props.age}세</p>
      <p>직업 : {props.job}</p>
      <p>성별 : {props.gender}</p>
      <p>이메일 : {props.email}</p>
    </>
  );
}

export default Name;

// 자식 컴포넌트
