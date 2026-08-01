import test from "node:test";
import assert from "node:assert/strict";
import { PROJECTS } from "../../data/projects";
import { SKILL_DOMAINS, SKILLS } from "../../data/skills";
import { fenSquares } from "../../components/chess/MiniBoard";
import { normaliseChessUsername, pgnSha256 } from "../../lib/chess/import-providers";
import { classifyChessImportError } from "../../lib/chess/import-errors";
import { isBrilliantMove } from "../../lib/chess/classify-move";
import { isAllowedContactOrigin, validateContactInput } from "../../lib/contact/validation";

test("all supplied repositories are represented once and remain deployment-pending",()=>{
  assert.equal(PROJECTS.length,9);
  assert.equal(new Set(PROJECTS.map(project=>project.githubUrl)).size,9);
  assert.ok(PROJECTS.every(project=>project.liveUrlStatus==="pending"&&!project.liveUrl));
});

test("public skills remain ML-focused and use qualitative levels",()=>{
  const allowed=new Set(["foundations","deep-learning","computer-vision","nlp","recommenders","reinforcement-learning","scientific-computing","mlops"]);
  assert.ok(SKILL_DOMAINS.every(domain=>allowed.has(domain.id)));
  assert.ok(SKILLS.every(skill=>!/\d+%/.test(skill.experienceLabel)));
});

test("mini-board expands a FEN to exactly 64 squares",()=>{
  const squares=fenSquares("8/8/8/3k4/8/4K3/8/8 w - - 0 1");
  assert.equal(squares.length,64); assert.equal(squares.filter(Boolean).length,2);
});

test("provider usernames and stable PGN hashes are validated",async()=>{
  assert.equal(normaliseChessUsername(" Eltun_LTN "),"Eltun_LTN");
  assert.throws(()=>normaliseChessUsername("bad name"));
  assert.equal(await pgnSha256("x\r\n"),await pgnSha256("x\n"));
});

test("chess import errors never expose failed database queries",()=>{
  const failure=classifyChessImportError(new Error('Failed query: select * from "chess_connections" params: lichess,1'),"preview");
  assert.equal(failure.status,503);
  assert.equal(failure.code,"IMPORT_SCHEMA_NOT_READY");
  assert.equal(failure.message.includes("select"),false);
  assert.equal(classifyChessImportError(new Error("The public username was not found."),"preview").status,404);
});

test("queen trades cannot be labelled brilliant",()=>{
  assert.equal(isBrilliantMove({playedMoveUci:"d1d8",bestMoveUci:"d1d8",centipawnLoss:0,mateBefore:null,mateAfter:null,forced:false,book:false,sacrificeCandidate:true,moverEvaluationBefore:0,alternativeGap:300,isQueenTrade:true}),false);
});

test("contact validation strips nulls, enforces timing and locks origin",()=>{
  const now=10_000;
  const result=validateContactInput({name:"El\0tun",email:"e@example.com",subject:"Hello",message:"A sufficiently long contact message.",startedAt:5_000},now);
  assert.equal(result.ok,true); if(result.ok) assert.equal(result.data.name,"Eltun");
  assert.equal(validateContactInput({name:"E",email:"bad",subject:"x",message:"short",startedAt:9_900},now).ok,false);
  assert.equal(isAllowedContactOrigin("https://probabil.dpdns.org","https://probabil.dpdns.org/api/contact","https://probabil.dpdns.org"),true);
  assert.equal(isAllowedContactOrigin("https://evil.example","https://probabil.dpdns.org/api/contact","https://probabil.dpdns.org"),false);
});
