import React from 'react';
import { useParams } from 'react-router-dom';
import {
  passAggConfig,
  emoRegConfig,
  empathyConfig,
  relPersistConfig,
  pessimismOptimismConfig,
} from './challengesData.js';
import GenericLikertTest from './GenericLikertTest.jsx';

const TEST_CONFIG_MAP = {
  passAgg: passAggConfig,
  emoReg: emoRegConfig,
  empathy: empathyConfig,
  relPersist: relPersistConfig,
  pOpt: pessimismOptimismConfig,
};

export default function LikertTestLoader({ onCompleteTest, onBack }) {
  const { testId } = useParams();
  const config = TEST_CONFIG_MAP[testId];

  if (!config) {
    return (
      <div className="mx-auto max-w-xl px-4 py-12 text-center text-slate-200">
        <h2 className="text-lg font-semibold">Assessment Not Found</h2>
        <p className="mt-1 text-sm text-slate-400">
          No test configuration matched <code className="font-mono text-raptor-cyan">{testId}</code>.
        </p>
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="mt-4 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800"
          >
            Back to Vetting Hub
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-raptor-void px-4 py-6 text-slate-100">
      <div className="mx-auto max-w-2xl">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="mb-4 text-xs font-medium text-slate-400 hover:text-slate-200"
          >
            ← Back to Vetting Hub
          </button>
        )}
        <GenericLikertTest
          config={config}
          onComplete={(results) => {
            if (onCompleteTest) {
              onCompleteTest(testId, results);
            }
          }}
        />
      </div>
    </div>
  );
}